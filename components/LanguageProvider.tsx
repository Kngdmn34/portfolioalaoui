"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "fr";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * One language state for the whole site. The intro gate and the header toggle
 * both use it, and the choice is remembered for the next visit.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start as "en" so server and client render the same markup. The
  // saved choice is applied after mount; the intro gate still asks on every
  // visit, but highlights the last choice.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    let saved: Lang = "en";
    try {
      if (localStorage.getItem("lang") === "fr") saved = "fr";
    } catch {
      // localStorage may be unavailable; English is the safe default.
    }
    setLangState(saved);
    document.documentElement.lang = saved;
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("lang", next);
    } catch {
      // The switch still works for this visit without persistence.
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }
  return context;
}
