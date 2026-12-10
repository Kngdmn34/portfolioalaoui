"use client";

import { useId, useState } from "react";
import { languages, skillGroups } from "@/data/content";
import {
  ChevronDownIcon,
  CloudIcon,
  CodeIcon,
  LayersIcon,
  SupportIcon,
  TerminalIcon,
} from "@/components/icons";

const groupIcons = {
  cloud: CloudIcon,
  layers: LayersIcon,
  code: CodeIcon,
  terminal: TerminalIcon,
  support: SupportIcon,
};

export function SkillsSection() {
  const panelBase = useId();
  const firstCategory = skillGroups[0]?.category;
  const [open, setOpen] = useState<string[]>(firstCategory ? [firstCategory] : []);

  const allOpen = open.length === skillGroups.length;

  const toggleGroup = (category: string) => {
    setOpen((current) =>
      current.includes(category)
        ? current.filter((name) => name !== category)
        : [...current, category],
    );
  };

  const toggleAll = () => {
    setOpen(allOpen ? [] : skillGroups.map((group) => group.category));
  };

  return (
    <div>
      <div className="flex items-center justify-end gap-3 pb-3">
        <button
          type="button"
          onClick={toggleAll}
          className="shrink-0 rounded-control border border-hairline px-3 py-1 text-[12px] text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="border-y border-hairline">
        {skillGroups.map((group, index) => {
          const Icon = groupIcons[group.icon];
          const isOpen = open.includes(group.category);
          const buttonId = `${panelBase}-${index}-button`;
          const panelId = `${panelBase}-${index}-panel`;

          return (
            <div key={group.category} className="border-b border-hairline last:border-b-0">
              <h2>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleGroup(group.category)}
                  className="flex w-full items-start gap-3 py-3 text-left"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" />

                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium leading-tight text-ink-primary">
                      {group.category}
                    </span>
                    <span className="mt-1 block text-[12px] leading-relaxed text-ink-faint">
                      {group.summary}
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
                className="pb-4 pl-7"
              >
                <div className="space-y-4 border-t border-hairline pt-3">
                  {group.subgroups.map((subgroup) => (
                    <div key={subgroup.name}>
                      <h3 className="text-[12px] font-medium text-ink-secondary">
                        {subgroup.name}
                      </h3>
                      {subgroup.note && (
                        <p className="mt-0.5 text-[12px] leading-relaxed text-ink-faint">
                          {subgroup.note}
                        </p>
                      )}
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {subgroup.items.map((item) => (
                          <li key={item}>
                            <span className="inline-block rounded-[4px] border border-hairline bg-surface px-2 py-[3px] text-[12px] leading-tight text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-t border-hairline pt-4">
        <h2 className="text-[13px] font-medium text-ink-primary">Languages</h2>
        <div className="flex flex-wrap gap-1.5">
          {languages.map((lang) => (
            <span
              key={lang}
              className="inline-block rounded-[4px] border border-hairline bg-surface px-2 py-[3px] text-[12px] leading-tight text-ink-secondary"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
