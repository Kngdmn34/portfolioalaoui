"use client";

import { useContent } from "@/data/i18n";
import { ArrowUpRightIcon } from "@/components/icons";

export function ProjectsSection() {
  const { projects } = useContent();

  return (
    <div className="border-y border-hairline">
      {projects.map((project, index) => {
        // Cards without a real destination render as plain text rather than a
        // dead link. Swap `href: "#"` in data/content.ts once each is live.
        const hasLink = Boolean(project.href) && project.href !== "#";

        return (
          <article
            key={project.name}
            className="grid gap-2 border-b border-hairline py-5 last:border-b-0 sm:grid-cols-[28px_1fr] sm:gap-4"
          >
            <span className="font-mono text-[11px] tabular-nums text-ink-faint">
              {index + 1}
            </span>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                {hasLink ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 text-[14px] font-medium leading-tight text-ink-primary transition-colors duration-150 hover:text-accent-text"
                  >
                    {project.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.logo}
                        alt=""
                        aria-hidden
                        width={20}
                        height={20}
                        className="h-5 w-5 rounded-[6px] border border-hairline"
                      />
                    ) : null}
                    {project.name}
                    <ArrowUpRightIcon className="h-4 w-4 text-ink-faint transition-colors duration-150 group-hover:text-accent-text" />
                  </a>
                ) : (
                  <h2 className="inline-flex items-center gap-2 text-[14px] font-medium leading-tight text-ink-primary">
                    {project.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.logo}
                        alt=""
                        aria-hidden
                        width={20}
                        height={20}
                        className="h-5 w-5 rounded-[6px] border border-hairline"
                      />
                    ) : null}
                    {project.name}
                  </h2>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block rounded-[4px] border border-hairline px-2 py-[3px] font-mono text-[11px] leading-tight text-ink-faint"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-ink-secondary">
                {project.description}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
