"use client";

import { useContent, useUi } from "@/data/i18n";

export function ExperienceSection() {
  const { experience } = useContent();
  const t = useUi().experience;

  return (
    <ol className="border-y border-hairline">
      {experience.map((item) => {
        const isCurrent = item.period.toLowerCase().includes("present");
        return (
          <li
            key={`${item.org}-${item.role}`}
            className="grid gap-3 border-b border-hairline py-5 last:border-b-0 md:grid-cols-[150px_1fr] md:gap-6"
          >
            <div>
              <p className="font-mono text-[11px] leading-5 text-ink-faint">{item.period}</p>
              <p className="mt-1 text-[13px] leading-5 text-ink-secondary">{item.org}</p>
              {isCurrent && (
                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-ink-faint">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {t.current}
                </p>
              )}
            </div>

            <div>
              <h2 className="text-[14px] font-medium leading-tight text-ink-primary">
                {item.role}
              </h2>
              <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-ink-secondary">
                {item.summary}
              </p>
              {item.areas ? (
                <dl className="mt-3 space-y-2">
                  {item.areas.map((area) => (
                    <div
                      key={area.label}
                      className="grid grid-cols-[72px_1fr] gap-x-3 sm:grid-cols-[86px_1fr]"
                    >
                      <dt className="pt-px font-mono text-[11px] leading-relaxed text-ink-faint">
                        {area.label}
                      </dt>
                      <dd className="text-[13px] leading-relaxed text-ink-secondary">
                        {area.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                item.highlights &&
                item.highlights.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-[13px] leading-relaxed text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-2.5 shrink-0 bg-ink-faint"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
