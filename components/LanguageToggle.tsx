"use client";

import { useLanguage, type Lang } from "./LanguageProvider";
import { useUi } from "@/data/i18n";

/** Small EN / FR segment that sits next to the theme toggle. */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const t = useUi().header;

  return (
    <div
      role="group"
      aria-label={t.group}
      className={`inline-flex h-8 shrink-0 items-center rounded-control border border-hairline p-0.5 ${className}`}
    >
      {(["en", "fr"] as Lang[]).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          title={code === "en" ? t.switchToEnglish : t.switchToFrench}
          className={`inline-flex h-full min-w-[30px] items-center justify-center rounded-[4px] px-1.5 font-mono text-[10px] tracking-[0.04em] transition-colors duration-150 ${
            lang === code
              ? "bg-surface text-ink-primary"
              : "text-ink-faint hover:text-ink-primary"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
