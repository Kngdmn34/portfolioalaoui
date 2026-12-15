import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/posts";
import { ThemeToggle } from "@/components/ThemeToggle";

const siteUrl = "https://alaouianass.netlify.app";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  const description = post.paragraphs[0].replace(/==([^=]+)==/g, "$1").slice(0, 160);
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.title,
      description,
      publishedTime: post.dateTime,
      images: [
        {
          url: `${siteUrl}/og.png`,
          width: 1200,
          height: 630,
          alt: "Anass Harma Alaoui — Cloud Security Engineer",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [`${siteUrl}/og.png`],
    },
  };
}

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

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <main className="min-h-dvh bg-base-deep px-4 py-3 sm:px-6 sm:py-6">
      <div className="mx-auto w-full max-w-[680px]">
        <header className="mb-4 grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-hairline pb-3">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-ink-faint transition-colors duration-150 hover:text-ink-primary"
          >
            <span aria-hidden="true">←</span>
            Back to portfolio
          </Link>
          <p className="hidden text-center font-mono text-[10px] tracking-[0.06em] text-ink-faint sm:block">
            Field notes / {post.topic}
          </p>
          <div className="justify-self-end">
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
          <p className="mt-3 text-[13px] text-ink-secondary">By Anass Harma Alaoui</p>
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
