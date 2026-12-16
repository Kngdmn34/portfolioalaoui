import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/posts";
import { BlogPostView } from "@/components/BlogPostView";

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

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return <BlogPostView slug={params.slug} />;
}
