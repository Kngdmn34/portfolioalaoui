"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let initPromise: Promise<void> | null = null;

function initPostHog(): Promise<void> {
  if (!POSTHOG_KEY || typeof window === "undefined") return Promise.resolve();
  if (initPromise) return initPromise;
  initPromise = import("posthog-js").then(({ default: posthog }) => {
    if ((posthog as unknown as { __lo_portfolio_init?: boolean }).__lo_portfolio_init) return;
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      ui_host: "https://us.posthog.com",
      person_profiles: "identified_only",
      capture_pageview: false, // captured manually on route change
      capture_pageleave: true, // required for heatmap scrollmaps
      autocapture: true, // required for clickmaps
      // Privacy-friendly defaults for a personal portfolio (no tracking cookies).
      persistence: "memory",
      respect_dnt: true,
      // Session replay + heatmaps.
      disable_session_recording: false,
      capture_heatmaps: true,
      capture_dead_clicks: true,
      session_recording: {
        maskAllInputs: true,
      },
    });
    (posthog as unknown as { __lo_portfolio_init?: boolean }).__lo_portfolio_init = true;
  });
  return initPromise;
}

function PostHogPageView() {
  const pathname = usePathname();

  useEffect(() => {
    if (!POSTHOG_KEY || !pathname) return;
    initPostHog().then(async () => {
      const { default: posthog } = await import("posthog-js");
      // Read the query string at capture time. useSearchParams would force
      // this static layout into a client-side-rendering bailout on every page.
      const search = window.location.search;
      const url = window.origin + pathname + search;
      posthog.capture("$pageview", { $current_url: url });
    });
  }, [pathname]);

  return null;
}

/**
 * Loads PostHog on the client only. No SSR markup changes, so hydration stays
 * stable. When NEXT_PUBLIC_POSTHOG_KEY is unset, this is a no-op.
 */
export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void initPostHog();
  }, []);

  return (
    <>
      {POSTHOG_KEY ? <PostHogPageView /> : null}
      {children}
    </>
  );
}
