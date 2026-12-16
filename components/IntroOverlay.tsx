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
import { useContent, useUi } from "@/data/i18n";
import { useLanguage, type Lang } from "./LanguageProvider";
import { ChevronDownIcon } from "./icons";

/** Each state holds for this long before the next one appears. */
type Phase = "language" | "name" | "first" | "second" | "skills";

const HOLD_MS: Record<Phase, number> = {
  // The language gate waits for a choice; it never advances on a timer.
  language: 0,
  name: 5000,
  first: 15000,
  second: 15000,
  skills: 8000,
};

/** Language choice, then the name once, then a recommendation/skills loop. */
const NEXT_PHASE: Record<Phase, Phase> = {
  language: "name",
  name: "first",
  first: "second",
  second: "skills",
  skills: "first",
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

const keyTools = [
  {
    label: "Intune",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="7" y="3" width="10" height="14" rx="2" />
        <path d="M10 17h4" strokeLinecap="round" />
        <path d="M4 8.5c-1 .9-1.5 2-1.5 3.5s.5 2.6 1.5 3.5M20 8.5c1 .9 1.5 2 1.5 3.5s-.5 2.6-1.5 3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Entra ID",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 3 19 6v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
        <path d="M9.25 12.25 11 14l3.75-4.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Microsoft 365",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 5.5 13 3v18L3 18.5v-13Z" opacity=".9" />
        <path d="M14 6h5a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-5V6Z" opacity=".55" />
      </svg>
    ),
  },
  {
    label: "AWS",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M7.5 16.5h8.2a3.3 3.3 0 0 0 .3-6.6A4.8 4.8 0 0 0 6.8 8.5a3.2 3.2 0 0 0 .7 8Z" strokeLinejoin="round" />
        <path d="M7 19c2 .9 4 .9 5 .9 2.8 0 4.8-.6 6.5-1.8" strokeLinecap="round" />
        <path d="m17 16.8 1.8 1.3L19 20" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "GitHub Actions",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Terraform",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8.3 5.2 14 8.5v6.6l-5.7-3.3V5.2Zm6.4 3.3v6.6l5.7-3.3V5.2l-5.7 3.3ZM2 1.9l5.7 3.3v6.6L2 8.5V1.9Zm6.3 13.5 5.7 3.3v6.6l-5.7-3.3v-6.6Z" />
      </svg>
    ),
  },
];

/**
 * Full-page intro. It never leaves on its own: the visitor scrolls down or
 * presses the cue. Left alone, the name gives way to the two references and
 * then the references keep alternating in the middle of the same panel.
 */
export function IntroOverlay() {
  const reducedMotion = useReducedMotion();
  const t = useUi();
  const { lang, setLang } = useLanguage();
  const { profile, recommendations } = useContent();
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<Phase>("language");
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
    if (!visible || phase === "language") return;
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
      // The language gate adds two more controls. Keep Tab cycling inside
      // the dialog instead of letting focus leak into the page underneath.
      if (event.key === "Tab") {
        event.preventDefault();
        const buttons = Array.from(
          dialogRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [],
        );
        if (buttons.length === 0) return;
        const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const next =
          current === -1
            ? event.shiftKey
              ? buttons.length - 1
              : 0
            : event.shiftKey
              ? (current - 1 + buttons.length) % buttons.length
              : (current + 1) % buttons.length;
        buttons[next]?.focus();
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
          aria-label={t.intro.ariaLabel}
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
              {phase === "language" ? (
                <motion.div key="language" {...swap} className="flex flex-col items-center">
                  <p className="font-mono text-[11px] tracking-[0.06em] text-ink-faint">
                    {t.intro.chooseLanguage}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {(["en", "fr"] as Lang[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={lang === code}
                        onClick={() => {
                          setLang(code);
                          setPhase("name");
                        }}
                        className={`flex min-w-[150px] items-center gap-3 rounded-card border bg-surface px-5 py-4 text-left transition-colors duration-150 ${
                          lang === code
                            ? "border-hairline-strong"
                            : "border-hairline hover:border-hairline-strong"
                        }`}
                      >
                        <span className="font-mono text-[13px] text-accent-text">
                          {code.toUpperCase()}
                        </span>
                        <span className="text-[14px] font-medium text-ink-primary">
                          {code === "en" ? t.intro.english : t.intro.french}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div aria-hidden="true" className="mx-auto mt-6 h-px w-10 bg-accent" />
                </motion.div>
              ) : phase === "name" ? (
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
              ) : phase === "skills" ? (
                <motion.div key="skills" {...swap} className="flex flex-col items-center">
                  <p className="font-mono text-[11px] text-ink-faint">{t.intro.coreTools}</p>
                  <motion.ul
                    className="mt-8 flex flex-wrap items-center justify-center gap-5 sm:gap-7"
                    aria-label={t.intro.coreTools}
                    initial={reducedMotion ? false : "hidden"}
                    animate="show"
                    variants={{
                      hidden: {},
                      show: {
                        transition: {
                          staggerChildren: reducedMotion ? 0 : 0.09,
                          delayChildren: reducedMotion ? 0 : 0.12,
                        },
                      },
                    }}
                  >
                    {keyTools.map((tool) => (
                      <motion.li
                        key={tool.label}
                        variants={{
                          hidden: { opacity: 0, y: 14, scale: 0.92 },
                          show: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: { duration: reducedMotion ? 0 : 0.4, ease: "easeOut" },
                          },
                        }}
                        className="flex flex-col items-center gap-2"
                      >
                        <span className="grid h-12 w-12 place-items-center rounded-card border border-hairline bg-surface text-ink-secondary sm:h-14 sm:w-14">
                          <span className="h-6 w-6 sm:h-7 sm:w-7">{tool.icon}</span>
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.03em] text-ink-faint">
                          {tool.label}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>
                  <div aria-hidden="true" className="mx-auto mt-8 h-px w-10 bg-accent" />
                </motion.div>
              ) : (
                <motion.div key={phase} {...swap}>
                  <p className="font-mono text-[11px] text-ink-faint">
                    {t.intro.recommendation}
                  </p>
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            ref={cueRef}
            type="button"
            onClick={dismiss}
            aria-label={t.intro.enterPortfolio}
            className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-control px-3 py-2 text-ink-faint transition-colors duration-150 hover:text-ink-primary"
          >
            <span className="font-mono text-[11px]">{t.intro.scrollDown}</span>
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
