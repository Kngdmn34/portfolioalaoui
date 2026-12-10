"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { MoonIcon, SunIcon } from "./icons";

type Theme = "dark" | "light";

type ViewTransition = { finished: Promise<void> };
type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransition;
};

/** Broadcast so the desktop rail and mobile header toggles never disagree. */
const THEME_EVENT = "portfolio-theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("light", theme === "light");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "light" ? "#eef0f4" : "#0a0c11");
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // localStorage may be unavailable (private mode, etc.) — theme just won't persist.
  }
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  // Stays null until mounted so we never render a guess that mismatches
  // the class the inline script in layout.tsx already applied.
  const [theme, setTheme] = useState<Theme | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  useEffect(() => {
    if (!theme) return;
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const sync = (event: Event) => {
      const detail = (event as CustomEvent<Theme>).detail;
      if (detail === "light" || detail === "dark") setTheme(detail);
    };
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  // Reserve the button's footprint before mount so nothing shifts.
  if (!theme) return <span aria-hidden="true" className="inline-block h-8 w-8" />;

  const next = theme === "dark" ? "light" : "dark";

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (busy.current) return;

    const doc = document as DocumentWithViewTransition;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const commit = () => {
      applyTheme(next);
      setTheme(next);
      window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: next }));
    };

    if (reduced) {
      commit();
      return;
    }

    if (!doc.startViewTransition) {
      // Fallback for browsers without the View Transitions API: let every
      // themed surface cross-fade for a moment.
      const root = document.documentElement;
      busy.current = true;
      root.classList.add("theme-transition");
      commit();
      window.setTimeout(() => {
        root.classList.remove("theme-transition");
        busy.current = false;
      }, 400);
      return;
    }

    // Circular reveal from the middle of the button. The radius reaches the
    // farthest viewport corner so the incoming palette fully covers the page.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-radius", `${radius}px`);

    busy.current = true;
    const transition = doc.startViewTransition(commit);
    transition.finished.finally(() => {
      busy.current = false;
      root.style.removeProperty("--theme-x");
      root.style.removeProperty("--theme-y");
      root.style.removeProperty("--theme-radius");
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-hairline text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary ${className}`}
    >
      {theme === "dark" ? (
        <SunIcon className="h-4 w-4" />
      ) : (
        <MoonIcon className="h-4 w-4" />
      )}
    </button>
  );
}
