"use client";

import { useContent, useUi } from "@/data/i18n";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  ArrowUpRightIcon,
  GlobeIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/icons";

const linkIcons = {
  mail: MailIcon,
  phone: PhoneIcon,
  web: GlobeIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

export function AboutSection() {
  const { profile, certifications } = useContent();
  const t = useUi().about;
  const email = profile.links.find((link) => link.icon === "mail")?.href.replace("mailto:", "") ?? "";
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-10">
      <div className="space-y-6">
        {/* The one built object: a printed access badge. */}
        <div className="relative max-w-[472px] overflow-hidden rounded-card border border-hairline-strong bg-surface">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-accent" />
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-ink-faint">{t.accessBadge}</p>
                <h2 className="mt-3 text-[18px] font-medium leading-tight text-ink-primary">
                  {profile.name}
                </h2>
                <p className="mt-1 text-[13px] text-ink-secondary">{profile.role}</p>
              </div>
              <div
                aria-hidden="true"
                className="grid h-14 w-14 shrink-0 place-items-center rounded-control border border-hairline bg-panel font-mono text-base text-ink-primary"
              >
                {initials}
              </div>
            </div>

            <dl className="mt-5 space-y-1.5 border-t border-hairline pt-4">
              <div className="grid grid-cols-[52px_1fr] gap-3">
                <dt className="font-mono text-[11px] leading-5 text-ink-faint">{t.id}</dt>
                <dd className="font-mono text-[11px] leading-5 text-ink-secondary">AHA-2026</dd>
              </div>
              <div className="grid grid-cols-[52px_1fr] gap-3">
                <dt className="font-mono text-[11px] leading-5 text-ink-faint">{t.scope}</dt>
                <dd className="font-mono text-[11px] leading-5 text-ink-secondary">
                  {t.scopeValue}
                </dd>
              </div>
              <div className="grid grid-cols-[52px_1fr] gap-3">
                <dt className="font-mono text-[11px] leading-5 text-ink-faint">{t.breadth}</dt>
                <dd className="font-mono text-[11px] leading-5 text-ink-secondary">
                  {t.breadthValue}
                </dd>
              </div>
              {profile.availability && (
                <div className="grid grid-cols-[52px_1fr] gap-3">
                  <dt className="font-mono text-[11px] leading-5 text-ink-faint">{t.status}</dt>
                  <dd className="flex items-center gap-1.5 text-[12px] leading-5 text-ink-secondary">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {profile.availability}
                  </dd>
                </div>
              )}
            </dl>

            <div aria-hidden="true" className="badge-lines mt-4 h-7" />
          </div>
        </div>

        <p className="max-w-[62ch] text-[14px] leading-relaxed text-ink-secondary">
          {profile.bio}
        </p>
      </div>

      <div className="space-y-8">
        <section aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="text-[13px] font-medium text-ink-primary">
            {t.contact}
          </h2>
          <ul className="mt-3 border-t border-hairline">
            {profile.links.map((link) => {
              const Icon = linkIcons[link.icon];
              const external = link.href.startsWith("http");
              return (
                <li
                  key={link.label}
                  className="flex min-h-[44px] items-center gap-2 border-b border-hairline py-1.5"
                >
                  <span className="w-[64px] shrink-0 font-mono text-[11px] text-ink-faint">
                    {link.label}
                  </span>
                  <a
                    href={link.href}
                    {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    className="group flex min-h-[44px] min-w-0 flex-1 items-center gap-2 py-1 text-[13px] text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-ink-faint" />
                    <span className="truncate">{link.display}</span>
                    {external && (
                      <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-ink-faint" />
                    )}
                  </a>
                  {link.icon === "mail" && <CopyEmailButton email={email} />}
                </li>
              );
            })}
          </ul>
        </section>

        {certifications.length > 0 && (
          <section aria-labelledby="certifications-heading">
            <h2
              id="certifications-heading"
              className="text-[13px] font-medium text-ink-primary"
            >
              {t.certifications}
            </h2>
            <ul className="mt-3 border-t border-hairline">
              {certifications.map((certification) => (
                <li
                  key={certification.code}
                  className="flex gap-3 border-b border-hairline py-2"
                >
                  <span className="w-[64px] shrink-0 pt-px font-mono text-[11px] leading-relaxed text-ink-faint">
                    {certification.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] leading-relaxed text-ink-secondary">
                      {certification.title}
                    </p>
                    <p className="font-mono text-[11px] leading-relaxed text-ink-faint">
                      {certification.issuer} · {certification.status}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
