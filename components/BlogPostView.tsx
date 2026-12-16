"use client";

import Link from "next/link";
import { usePosts, useUi } from "@/data/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

/** ==sentence== in the copy becomes a crayon marker, in either language. */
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

/** Client view so the header and article follow the header language toggle. */
export function BlogPostView({ slug }: { slug: string }) {
  const posts = usePosts();
  const t = useUi().blog;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return null;

  return (
    <main className="min-h-dvh bg-base-deep px-4 py-3 sm:px-6 sm:py-6">
      <div className="mx-auto w-full max-w-[680px]">
        <header className="mb-4 grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-hairline pb-3">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-ink-faint transition-colors duration-150 hover:text-ink-primary"
          >
            <span aria-hidden="true">←</span>
            {t.backToPortfolio}
          </Link>
          <p className="hidden text-center font-mono text-[10px] tracking-[0.06em] text-ink-faint sm:block">
            {t.fieldNotes} / {post.topic}
          </p>
          <div className="flex items-center gap-2 justify-self-end">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </header>

        <article className="w-full rounded-panel border border-hairline bg-panel p-6 sm:p-8">
          <header className="mt-8 border-b border-hairline pb-6">
            <p className="font-mono text-[10px] tracking-[0.06em] text-ink-faint">
              <time dateTime={post.dateTime}>{post.date}</time>
              <span aria-hidden="true"> · </span>
              <span>{post.topic}</span>
              <span aria-hidden="true"> · </span>
              <span>{post.readingTime}</span>
            </p>
            <h1 className="mt-3 text-[clamp(24px,4vw,34px)] font-medium leading-tight tracking-[-0.02em] text-ink-primary">
              {post.title}
            </h1>
            <p className="mt-3 text-[13px] text-ink-secondary">
              {t.by} Anass Harma Alaoui
            </p>
          </header>

          <div className="mt-6 space-y-4">
            {post.paragraphs.map((paragraph, index) => (
              <p
                key={`${post.slug}-p-${index}`}
                className="text-[14px] leading-[1.8] text-ink-secondary"
              >
                {markedParagraph(paragraph)}
              </p>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
