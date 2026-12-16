"use client";

import { useRef, type KeyboardEvent, type MutableRefObject } from "react";
import { useUi } from "@/data/i18n";
import {
  AboutIcon,
  BlogIcon,
  ExperienceIcon,
  ProjectsIcon,
  RecommendationsIcon,
  SkillsIcon,
} from "./icons";

export type TabId = "about" | "skills" | "experience" | "projects" | "blog" | "recommendations";

type Tab = {
  id: TabId;
  label: string;
  /** Shorter label used in the mobile tab bar. */
  short: string;
  Icon: typeof AboutIcon;
};

export const TABS: Tab[] = [
  { id: "about", label: "About", short: "About", Icon: AboutIcon },
  { id: "skills", label: "Skills", short: "Skills", Icon: SkillsIcon },
  { id: "experience", label: "Experience", short: "Work", Icon: ExperienceIcon },
  { id: "projects", label: "Projects", short: "Projects", Icon: ProjectsIcon },
  { id: "blog", label: "Blog", short: "Blog", Icon: BlogIcon },
  {
    id: "recommendations",
    label: "Recommendations",
    short: "Reviews",
    Icon: RecommendationsIcon,
  },
];

/** Shared keyboard behaviour for a vertical/horizontal tablist. */
function tabKeyHandler(
  active: TabId,
  onChange: (id: TabId) => void,
  refs: MutableRefObject<Array<HTMLButtonElement | null>>
) {
  return (event: KeyboardEvent) => {
    const index = TABS.findIndex((tab) => tab.id === active);
    let next = index;
    const vertical = event.currentTarget.getAttribute("aria-orientation") === "vertical";

    switch (event.key) {
      case "ArrowDown":
        if (!vertical) return;
        next = (index + 1) % TABS.length;
        break;
      case "ArrowRight":
        next = (index + 1) % TABS.length;
        break;
      case "ArrowUp":
        if (!vertical) return;
        next = (index - 1 + TABS.length) % TABS.length;
        break;
      case "ArrowLeft":
        next = (index - 1 + TABS.length) % TABS.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = TABS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    onChange(TABS[next].id);
    refs.current[next]?.focus();
  };
}

export function DesktopTabNav({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (id: TabId) => void;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = tabKeyHandler(active, onChange, refs);
  const t = useUi();

  return (
    <div
      role="tablist"
      aria-label={t.sectionsAria}
      aria-orientation="vertical"
      onKeyDown={onKeyDown}
      className="flex flex-col gap-0.5"
    >
      {TABS.map(({ id, Icon }, index) => {
        const isActive = id === active;
        const label = t.tabs[id];
        return (
          <button
            key={id}
            ref={(node) => {
              refs.current[index] = node;
            }}
            id={`tab-${id}`}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(id)}
            className={`group relative flex h-9 items-center gap-2 rounded-control px-3 text-left text-[13px] transition-colors duration-150 ${
              isActive
                ? "bg-surface text-ink-primary"
                : "text-ink-secondary hover:bg-surface hover:text-ink-primary"
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-3 shrink-0 font-mono text-[11px] tabular-nums ${
                isActive ? "text-accent-text" : "text-ink-faint"
              }`}
            >
              {index + 1}
            </span>
            <Icon
              className={`h-4 w-4 shrink-0 ${
                isActive ? "text-ink-primary" : "text-ink-faint"
              }`}
            />
            <span className="truncate">{label}</span>
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-y-1 left-0 w-[2px] rounded-full bg-accent"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export function MobileTabBar({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (id: TabId) => void;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = tabKeyHandler(active, onChange, refs);
  const t = useUi();

  return (
    <nav
      role="tablist"
      aria-label={t.sectionsAria}
      onKeyDown={onKeyDown}
      className="glass-panel safe-bottom fixed inset-x-0 bottom-0 z-20 flex border-t border-hairline md:hidden"
    >
      {TABS.map(({ id, Icon }, index) => {
        const isActive = id === active;
        const label = t.tabs[id];
        const short = t.tabShort[id];
        return (
          <button
            key={id}
            ref={(node) => {
              refs.current[index] = node;
            }}
            id={`mobile-tab-${id}`}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${id}`}
            aria-label={label}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(id)}
            className="relative flex h-14 flex-1 flex-col items-center justify-center gap-1"
          >
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-5 top-0 h-[2px] rounded-full bg-accent"
              />
            )}
            <Icon
              className={`h-4 w-4 ${
                isActive ? "text-ink-primary" : "text-ink-faint"
              }`}
            />
            <span
              className={`text-[11px] leading-none ${
                isActive ? "text-ink-primary" : "text-ink-faint"
              }`}
            >
              {short}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
