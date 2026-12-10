"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
  type WheelEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile, recommendations } from "@/data/content";
import { ChevronDownIcon } from "./icons";

/** Each state holds for this long before the next one appears. */
const HOLD_MS = 5000;

type Phase = "name" | "first" | "second";

/** The two references alternate forever once the name has had its turn. */
const NEXT_PHASE: Record<Phase, Phase> = {
  name: "first",
  first: "second",
  second: "first",
};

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

  const dismiss = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setPhase(NEXT_PHASE[phase]), HOLD_MS);
    return () => clearTimeout(timer);
  }, [phase, visible]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dismiss]);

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
  const swap = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
    transition: { duration: reducedMotion ? 0 : 0.4, ease: "easeOut" as const },
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="dialog"
          aria-modal="true"
          aria-label="Introduction"
          onWheel={onWheel}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          className="fixed inset-0 z-50 flex items-center justify-center bg-base-deep px-6"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <div aria-live="polite" className="w-full max-w-[min(92vw,780px)] text-center">
            <AnimatePresence mode="wait">
              {phase === "name" ? (
                <motion.div key="name" {...swap}>
                  <h2 className="intro-name text-[clamp(40px,8vw,76px)] font-normal leading-[1.05] text-ink-primary">
                    {profile.name}
                  </h2>
                  <p className="mt-4 text-[13px] text-ink-secondary">{profile.role}</p>
                  <div aria-hidden="true" className="mx-auto mt-5 h-px w-10 bg-accent" />
                </motion.div>
              ) : (
                <motion.div key={phase} {...swap}>
                  <p className="font-mono text-[11px] text-ink-faint">Recommendation</p>
                  <blockquote className="mt-4 text-[clamp(17px,2vw,24px)] leading-[1.45] text-ink-primary">
                    “{recommendation?.comment}”
                  </blockquote>
                  <div aria-hidden="true" className="mx-auto mt-5 h-px w-10 bg-accent" />
                  <p className="mt-4 text-[13px] font-medium text-ink-primary">
                    {recommendation?.name}
                  </p>
                  <p className="mt-1 text-[12px] text-ink-faint">{recommendation?.role}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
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
