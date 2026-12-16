"use client";

import { useContent } from "@/data/i18n";

export function RecommendationsSection() {
  const { recommendations } = useContent();

  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {recommendations.map((rec, index) => (
        <li key={rec.name}>
          <figure className="flex h-full flex-col rounded-card border border-hairline bg-surface p-5">
            <p className="font-mono text-[11px] text-ink-faint">
              {String(index + 1).padStart(2, "0")}
            </p>
            <blockquote className="mt-3 flex-1 text-[13px] leading-relaxed text-ink-secondary">
              &ldquo;{rec.comment}&rdquo;
            </blockquote>
            <figcaption className="mt-4 border-t border-hairline pt-3">
              <p className="text-[13px] font-medium text-ink-primary">{rec.name}</p>
              <p className="mt-0.5 font-mono text-[11px] text-ink-faint">{rec.role}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
