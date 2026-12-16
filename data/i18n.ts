"use client";

import { useLanguage } from "@/components/LanguageProvider";
import * as enContent from "./content";
import * as frContent from "./content.fr";
import * as enPosts from "./posts";
import * as frPosts from "./posts.fr";
import { ui } from "./ui";

/** Interface copy in the active language. */
export function useUi() {
  const { lang } = useLanguage();
  return ui[lang];
}

/** Portfolio content in the active language. */
export function useContent() {
  const { lang } = useLanguage();
  return lang === "fr" ? frContent : enContent;
}

/** Blog posts in the active language. */
export function usePosts() {
  const { lang } = useLanguage();
  return lang === "fr" ? frPosts.blogPosts : enPosts.blogPosts;
}
