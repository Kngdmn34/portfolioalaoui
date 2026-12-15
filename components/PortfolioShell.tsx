"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BackgroundBubbles } from "@/components/BackgroundBubbles";
import { DesktopTabNav, MobileTabBar, TABS, type TabId } from "@/components/TabNav";
import { MapPinIcon } from "@/components/icons";

const IntroOverlay = dynamic(
  () => import("@/components/IntroOverlay").then((m) => m.IntroOverlay),
  { ssr: false },
);

const CAPTIONS: Record<TabId, string> = {
  about: "Profile, contact and background",
  skills: "Principal services and tools",
  experience: "Work history",
  projects: "Selected work",
  blog: "Field notes",
  recommendations: "Words from colleagues",
};

function tabFromHash(hash: string): TabId | null {
  const id = hash.replace("#", "");
  return TABS.some((tab) => tab.id === id) ? (id as TabId) : null;
}

type Props = {
  name: string;
  role: string;
  location: string;
  panels: Record<TabId, ReactNode>;
};

export function PortfolioShell({ name, role, location, panels }: Props) {
  const [active, setActive] = useState<TabId>("about");

  // Deep links: /#projects (or any tab id) opens that tab on load and on
  // back/forward. The hash is the tab's real id, so in-page links work too.
  useEffect(() => {
    const sync = () => {
      const match = tabFromHash(window.location.hash);
      if (match) setActive(match);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const selectTab = (id: TabId) => {
    setActive(id);
    const hash = `#${id}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  };

  const activeTab = TABS.find((tab) => tab.id === active) ?? TABS[0];

  return (
    <main className="relative flex min-h-dvh items-center justify-center px-3 py-3 sm:px-6 sm:py-6">
      <IntroOverlay />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="ambient-glow ambient-glow--top" />
        <div className="ambient-glow ambient-glow--bottom" />
        <BackgroundBubbles />
      </div>

      <div className="glass-panel relative z-10 flex h-[min(920px,calc(100dvh-1.5rem))] w-full max-w-[1460px] flex-col overflow-hidden rounded-panel sm:h-[min(920px,calc(100dvh-3rem))]">
        <header className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-hairline px-4 py-2.5 sm:gap-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="relative grid h-7 w-7 place-items-center font-mono text-[10px] tracking-[0.08em] text-ink-primary"
            >
              <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-accent/80" />
              <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-hairline-strong" />
              AH
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.04em] text-ink-faint sm:block">
              Dossier
            </span>
          </div>

          <div className="hidden min-w-0 text-center md:block">
            <p className="text-[14px] font-medium tracking-[-0.01em] text-ink-primary">
              {name}
            </p>
            <p className="font-mono text-[10px] tracking-[0.04em] text-ink-faint">
              {role}
            </p>
          </div>

          <div className="flex items-center justify-self-end gap-3">
            <p className="hidden items-center gap-1.5 font-mono text-[11px] text-ink-faint lg:flex">
              <MapPinIcon className="h-4 w-4 text-ink-faint" />
              {location}
            </p>
            <ThemeToggle />
          </div>
        </header>

        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-[240px] shrink-0 flex-col border-r border-hairline md:flex">
            <div className="px-6 pb-4 pt-6">
              <p className="font-mono text-[10px] tracking-[0.06em] text-ink-faint">
                Sections
              </p>
            </div>
            <DesktopTabNav active={active} onChange={selectTab} />
          </aside>

          <section className="flex min-w-0 min-h-0 flex-1 flex-col">
            <div className="border-b border-hairline px-5 py-4 sm:px-7 sm:py-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="font-mono text-[10px] tracking-[0.06em] text-ink-faint">
                  <span className="text-accent-text">
                    {String(TABS.findIndex((t) => t.id === active) + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true"> / </span>
                  {String(TABS.length).padStart(2, "0")}
                </p>
                <h1 className="text-[24px] font-medium tracking-[-0.015em] text-ink-primary sm:text-[28px]">
                  {activeTab.label}
                </h1>
              </div>
              <p className="mt-1.5 text-[13px] text-ink-secondary">
                {CAPTIONS[active]}
              </p>
            </div>

            {TABS.map((tab) => {
              const isActive = tab.id === active;
              return (
                <div
                  key={tab.id}
                  id={`panel-${tab.id}`}
                  role="tabpanel"
                  aria-label={tab.label}
                  tabIndex={isActive ? 0 : -1}
                  hidden={!isActive}
                  className={`content-scroll min-h-0 flex-1 overflow-y-auto px-5 pb-24 pt-5 sm:px-7 md:pb-8 ${
                    isActive ? "animate-panel" : ""
                  }`}
                >
                  {panels[tab.id]}
                </div>
              );
            })}
          </section>
        </div>
        <MobileTabBar active={active} onChange={selectTab} />
      </div>
    </main>
  );
}
