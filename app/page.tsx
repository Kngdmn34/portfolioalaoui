"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BackgroundBubbles } from "@/components/BackgroundBubbles";
import { IntroOverlay } from "@/components/IntroOverlay";
import { DesktopTabNav, MobileTabBar, TABS, type TabId } from "@/components/TabNav";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { RecommendationsSection } from "@/components/sections/RecommendationsSection";
import { MapPinIcon } from "@/components/icons";
import { profile } from "@/data/content";

const CAPTIONS: Record<TabId, string> = {
  about: "Profile, contact and background",
  skills: "Principal services and tools",
  experience: "Work history",
  projects: "Selected work",
  blog: "Field notes",
  recommendations: "References",
};

const isTabId = (value: string): value is TabId =>
  TABS.some((tab) => tab.id === value);

export default function Home() {
  const [active, setActive] = useState<TabId>("about");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Deep links work too: /#projects opens the Projects tab, and back/forward
  // or a later hash change keeps the visible section in sync.
  useEffect(() => {
    const syncFromHash = () => {
      const fromHash = window.location.hash.slice(1);
      if (isTabId(fromHash)) setActive(fromHash);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleChange = (id: TabId) => {
    setActive(id);
    // Keep the URL in sync without adding a history entry per tab click.
    window.history.replaceState(null, "", `#${id}`);
  };

  const activeIndex = TABS.findIndex((tab) => tab.id === active);
  const activeTab = TABS[activeIndex] ?? TABS[0];

  return (
    <main className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-base-deep md:p-6">
      <BackgroundBubbles />
      <IntroOverlay />
      {/* Dossier window: frosted panel, hairline frame, one quiet shadow.
          Full-bleed on mobile, a centered fixed-size window on desktop. */}
      <div className="glass-panel relative z-10 flex h-full w-full flex-col overflow-hidden md:h-[min(86vh,760px)] md:w-[min(1180px,100%)] md:flex-row md:rounded-panel md:border md:border-hairline md:shadow-window">
        {/* Mobile identity bar */}
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-hairline px-4 md:hidden">
          <div className="min-w-0">
            <p className="truncate text-[14px] font-medium text-ink-primary">
              {profile.name}
            </p>
            <p className="mt-0.5 truncate font-mono text-[11px] text-ink-faint">
              {profile.role}
            </p>
          </div>
          <ThemeToggle />
        </header>

        {/* Desktop rail: identity, sections, location, theme */}
        <aside className="glass-rail hidden w-[248px] shrink-0 flex-col border-r border-hairline p-5 md:flex lg:w-[264px]">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-hairline-strong bg-surface font-mono text-[12px] text-ink-primary"
            >
              AH
            </div>
            <div className="min-w-0">
              <p className="truncate text-[14px] font-medium leading-tight text-ink-primary">
                {profile.name}
              </p>
              <p className="mt-1 truncate font-mono text-[11px] leading-none text-ink-faint">
                {profile.role}
              </p>
            </div>
          </div>

          <div className="mt-7 flex-1">
            <DesktopTabNav active={active} onChange={handleChange} />
          </div>

          <div className="mt-6 border-t border-hairline pt-4">
            <p className="flex items-center gap-1.5 text-[12px] text-ink-secondary">
              <MapPinIcon className="h-4 w-4 text-ink-faint" />
              {profile.location}
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-ink-faint">Dossier 2026</span>
              <ThemeToggle />
            </div>
          </div>
        </aside>

        {/* Content column */}
        <section className="flex min-h-0 flex-1 flex-col">
          <header className="flex shrink-0 items-end justify-between gap-4 border-b border-hairline px-5 pb-4 pt-5 sm:px-7">
            <div>
              <p className="font-mono text-[11px] tabular-nums text-ink-faint">
                {activeIndex + 1} / {TABS.length}
              </p>
              <h1 className="mt-1 text-[20px] font-medium leading-tight text-ink-primary">
                {activeTab.label}
              </h1>
            </div>
            <p className="hidden pb-0.5 text-right text-[12px] text-ink-faint sm:block">
              {CAPTIONS[active]}
            </p>
          </header>

          {/* key={active} remounts the pane so its single entry animation replays. */}
          <div
            key={active}
            ref={scrollRef}
            id={`panel-${active}`}
            role="tabpanel"
            aria-label={activeTab.label}
            tabIndex={0}
            className="content-scroll animate-panel flex-1 overflow-y-auto px-5 pb-24 pt-5 sm:px-7 md:pb-8"
          >
            {active === "about" && <AboutSection />}
            {active === "skills" && <SkillsSection />}
            {active === "experience" && <ExperienceSection />}
            {active === "projects" && <ProjectsSection />}
            {active === "blog" && <BlogSection />}
            {active === "recommendations" && <RecommendationsSection />}
          </div>
        </section>
      </div>

      <MobileTabBar active={active} onChange={handleChange} />
    </main>
  );
}
