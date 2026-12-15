"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
  type WheelEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile, recommendations } from "@/data/content";
import {
  ChevronDownIcon,
  CloudIcon,
  CodeIcon,
  LayersIcon,
  SupportIcon,
  TerminalIcon,
} from "./icons";

const keySkills = [
  { label: "Azure / Intune", Icon: CloudIcon },
  { label: "Cloud security", Icon: LayersIcon },
  { label: "Linux", Icon: TerminalIcon },
  { label: "Automation", Icon: CodeIcon },
  { label: "Support", Icon: SupportIcon },
];

/** Each state holds for this long before the next one appears. The second
    reference lingers much longer than the first. */
type Phase = "name" | "first" | "second";

const HOLD_MS: Record<Phase, number> = {
  name: 5000,
  first: 15000,
  second: 15000,
};

/** The two references alternate forever once the name has had its turn. */
const NEXT_PHASE: Record<Phase, Phase> = {
  name: "first",
  first: "second",
  second: "first",
};

/**
 * Recommendation text reveals word by word. Words are kept as separate
 * inline blocks so each one can rise and fade while the sentence still wraps
 * normally; real spaces between them keep the copy readable to screen readers.
 */
function FadeQuote({ text, reduced }: { text: string; reduced: boolean }) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <motion.blockquote
      className="mt-4 text-[clamp(17px,2vw,24px)] leading-[1.45] text-ink-primary"
      initial={reduced ? false : "hidden"}
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            // Deliberately unhurried: each word gets its own beat instead of
            // the old near-instant 0.025s flicker.
            staggerChildren: reduced ? 0 : 0.072,
            delayChildren: reduced ? 0 : 0.1,
          },
        },
      }}
    >
      <span aria-hidden="true">“</span>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: reduced ? 0 : 0.7,
                  ease: "easeOut" as const,
                },
              },
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
      <span aria-hidden="true">”</span>
    </motion.blockquote>
  );
}

/**
 * Full-page intro. It never leaves on its own: the visitor scrolls down or
 * presses the cue. Left alone, the name gives way to the two references and
 * then the references keep alternating in the middle of the same panel.
 */
export function IntroOverlay() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<Phase>("name");
  const touchStartY = useRef<number | null>(null);
  const finished = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const dismiss = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setVisible(false);
  }, []);

  // Modal etiquette: focus moves into the intro while it is open, and back to
  // whatever had it before once the intro leaves — so a keyboard user is never
  // tabbing through a page they cannot see.
  useEffect(() => {
    if (visible) {
      returnFocus.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialogRef.current?.focus();
    } else {
      const previous = returnFocus.current;
      returnFocus.current = null;
      if (previous && previous !== document.body) previous.focus();
    }
  }, [visible]);

  // AnimatePresence waits for the outgoing text to finish before the next one
  // appears, so a freshly switched phase is invisible for a few hundred ms.
  // Start the hold at the switch but add the previous phase's exit time, so the
  // new recommendation is actually on screen for its full duration. Without
  // this the first reference lost the name's 0.45s exit and vanished in ~4.5s.
  const prevPhase = useRef<Phase | null>(null);

  useEffect(() => {
    if (!visible) return;
    const exitMs = reducedMotion
      ? 0
      : prevPhase.current === "name"
        ? 450
        : prevPhase.current
          ? 400
          : 0;
    const timer = setTimeout(() => {
      prevPhase.current = phase;
      setPhase(NEXT_PHASE[phase]);
    }, HOLD_MS[phase] + exitMs);
    return () => clearTimeout(timer);
  }, [phase, visible, reducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
        return;
      }
      // The intro has exactly one control, so keep Tab on it instead of
      // letting focus leak into the page underneath.
      if (event.key === "Tab") {
        event.preventDefault();
        cueRef.current?.focus();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, dismiss]);

  const onWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (event.deltaY > 0) dismiss();
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };

  const onTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    const currentY = event.touches[0]?.clientY;
    if (
      touchStartY.current !== null &&
      currentY !== undefined &&
      touchStartY.current - currentY > 24
    ) {
      dismiss();
    }
  };

  const recommendation = phase === "first" ? recommendations[0] : recommendations[1];
  const nameWords = profile.name.split(/\s+/).filter(Boolean);
  // Running letter index across the whole name, so the stagger flows through
  // the spaces instead of restarting at every word.
  const wordOffsets = nameWords.reduce<number[]>((offsets, word, index) => {
    offsets.push(index === 0 ? 0 : offsets[index - 1] + nameWords[index - 1].length);
    return offsets;
  }, []);
  const swap = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
    transition: { duration: reducedMotion ? 0 : 0.4, ease: "easeOut" as const },
  };
  // The name gets its own entrance: the whole block rises from near the bottom
  // of the viewport into the centre, but the words themselves fade in one after
  // another, left to right, so the line writes itself rather than appearing as
  // a solid slab. Its exit stays a short lift so the first recommendation is
  // not held up for long.
  const nameSwap = {
    initial: { y: "46vh" },
    animate: {
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 1.25,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
    exit: {
      opacity: 0,
      y: reducedMotion ? 0 : -20,
      transition: {
        duration: reducedMotion ? 0 : 0.45,
        ease: "easeIn" as const,
      },
    },
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Introduction"
          tabIndex={-1}
          style={{ outline: "none" }}
          onWheel={onWheel}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          className="fixed inset-0 z-50 flex items-center justify-center bg-base-deep px-4 sm:px-6"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: reducedMotion ? 0 : 1.15,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <div aria-live="polite" className="w-full max-w-[min(94vw,980px)] text-center">
            <AnimatePresence mode="wait">
              {phase === "name" ? (
                <motion.div key="name" {...nameSwap}>
                  <h2
                    aria-label={profile.name}
                    className="intro-name text-[clamp(44px,13.5vw,108px)] font-normal leading-[1.05] text-ink-primary"
                  >
                    <span aria-hidden="true">
                      {nameWords.map((word, wordIndex) => (
                        <Fragment key={`${word}-${wordIndex}`}>
                          <span className="inline-block whitespace-nowrap">
                            {word.split("").map((letter, letterIndex) => (
                              <motion.span
                                key={`${letter}-${letterIndex}`}
                                className="inline-block"
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  delay: reducedMotion
                                    ? 0
                                    : 0.3 + (wordOffsets[wordIndex] + letterIndex) * 0.04,
                                  duration: reducedMotion ? 0 : 0.55,
                                  ease: "easeOut" as const,
                                }}
                              >
                                {letter}
                              </motion.span>
                            ))}
                          </span>
                          {wordIndex < nameWords.length - 1 ? " " : null}
                        </Fragment>
                      ))}
                    </span>
                  </h2>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      delay: reducedMotion ? 0 : 0.95,
                      duration: reducedMotion ? 0 : 0.5,
                      ease: "easeOut" as const,
                    }}
                  >
                    <p className="mt-4 text-[13px] text-ink-secondary">{profile.role}</p>
                    <div aria-hidden="true" className="mx-auto mt-5 h-px w-10 bg-accent" />
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div key={phase} {...swap}>
                  <p className="font-mono text-[11px] text-ink-faint">Recommendation</p>
                  <FadeQuote
                    text={recommendation?.comment ?? ""}
                    reduced={Boolean(reducedMotion)}
                  />
                  <div aria-hidden="true" className="mx-auto mt-5 h-px w-10 bg-accent" />
                  <p className="mt-4 text-[13px] font-medium text-ink-primary">
                    {recommendation?.name}
                  </p>
                  {recommendation?.logo ? (
                    <span
                      aria-hidden="true"
                      className="company-mark mx-auto mt-3 h-5 w-40 text-ink-faint"
                      style={{
                        WebkitMaskImage: `url(${recommendation.logo})`,
                        maskImage: `url(${recommendation.logo})`,
                      }}
                    />
                  ) : null}
                  <p className="mt-2 text-[12px] text-ink-faint">{recommendation?.role}</p>

                  <motion.ul
                    className="mt-6 flex flex-wrap items-center justify-center gap-2"
                    aria-label="Key skills"
                    initial={reducedMotion ? false : "hidden"}
                    animate="show"
                    variants={{
                      hidden: {},
                      show: {
                        transition: {
                          staggerChildren: reducedMotion ? 0 : 0.08,
                          delayChildren: reducedMotion ? 0 : 0.35,
                        },
                      },
                    }}
                  >
                    {keySkills.map(({ label, Icon }) => (
                      <motion.li
                        key={label}
                        variants={{
                          hidden: { opacity: 0, y: 8, scale: 0.96 },
                          show: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: { duration: reducedMotion ? 0 : 0.35, ease: "easeOut" },
                          },
                        }}
                        className="inline-flex items-center gap-1.5 rounded-[4px] border border-hairline bg-surface px-2.5 py-1.5 text-[11px] text-ink-secondary"
                      >
                        <Icon className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                        <span>{label}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            ref={cueRef}
            type="button"
            onClick={dismiss}
            aria-label="Scroll down to enter the portfolio"
            className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-control px-3 py-2 text-ink-faint transition-colors duration-150 hover:text-ink-primary"
          >
            <span className="font-mono text-[11px]">Scroll down</span>
            <motion.span
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDownIcon className="h-4 w-4" />
            </motion.span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
