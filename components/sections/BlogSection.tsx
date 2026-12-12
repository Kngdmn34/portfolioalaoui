"use client";

import { useId, useState } from "react";
import { blogPosts } from "@/data/posts";
import { ChevronDownIcon } from "@/components/icons";

/**
 * A short-form index: only the post headers show at rest, and each one expands
 * in place on click. Same disclosure pattern as the Skills accordion, so the
 * two sections behave the same way without any new interaction model.
 */
export function BlogSection() {
  const panelBase = useId();
  const [open, setOpen] = useState<string[]>([]);

  const togglePost = (slug: string) => {
    setOpen((current) =>
      current.includes(slug)
        ? current.filter((name) => name !== slug)
        : [...current, slug],
    );
  };

  return (
    <div>
      <div className="border-y border-hairline">
        {blogPosts.map((post) => {
          const isOpen = open.includes(post.slug);
          const buttonId = `${panelBase}-${post.slug}-button`;
          const panelId = `${panelBase}-${post.slug}-panel`;

          return (
            <article
              key={post.slug}
              className="border-b border-hairline last:border-b-0"
            >
              <h2>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => togglePost(post.slug)}
                  className="flex w-full items-start gap-3 py-4 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-medium leading-snug text-ink-primary">
                      {post.title}
                    </span>
                  </span>

                  <ChevronDownIcon
                    className={`mt-0.5 h-4 w-4 shrink-0 text-ink-faint transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h2>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="pb-4 pr-7"
              >
                <div className="max-w-[68ch] space-y-2.5 border-t border-hairline pt-3">
                  {post.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[13px] leading-relaxed text-ink-secondary"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
