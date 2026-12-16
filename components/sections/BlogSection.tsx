"use client";

import Link from "next/link";
import { useState } from "react";
import { usePosts, useUi } from "@/data/i18n";
import { ChevronDownIcon } from "@/components/icons";

/**
 * A short-form index: only the post headers show at rest, and each one expands
 * in place on click. Same disclosure pattern as the Skills accordion, so the
 * two sections behave the same way without any new interaction model.
 */

/**
 * Sentences wrapped in ==double equals== are the post's point, and render as a
 * crayon marker. The marker lives in the copy, so highlighting a different
 * sentence is a data edit rather than a layout change.
 */
function markedParagraph(text: string) {
  return text.split(/==([^=]+)==/).map((segment, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="marker">
        {segment}
      </mark>
    ) : (
      segment
    ),
  );
}

export function BlogSection() {
  const blogPosts = usePosts();
  const t = useUi().blog;
  // Static prefix keeps aria IDs identical on the server and in the browser.
  const panelBase = "blog-post";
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
                    <span className="mt-1.5 block font-mono text-[10px] tracking-[0.04em] text-ink-faint">
                      <time dateTime={post.dateTime}>{post.date}</time>
                      <span aria-hidden="true"> · </span>
                      <span>{post.topic}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{post.readingTime}</span>
                    </span>
                  </span>

                  <ChevronDownIcon
                    className={`mt-0.5 h-4 w-4 shrink-0 text-ink-faint transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h2>

              <div className="disclosure" data-open={isOpen ? "true" : "false"}>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                >
                  <div className="max-w-[68ch] space-y-2.5 border-t border-hairline pb-4 pr-7 pt-3">
                    {post.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[13px] leading-relaxed text-ink-secondary"
                      >
                        {markedParagraph(paragraph)}
                      </p>
                    ))}
                    <p className="pt-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-mono text-[10px] tracking-[0.04em] text-ink-faint underline decoration-hairline underline-offset-4 transition-colors duration-150 hover:text-ink-primary"
                      >
                        {t.openPost}
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
