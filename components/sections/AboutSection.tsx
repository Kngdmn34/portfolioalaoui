"use client";

import { useEffect, useRef, useState } from "react";
import { education, profile } from "@/data/content";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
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

function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked — the mailto link next to this button still works.
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        title={copied ? "Copied" : "Copy email address"}
        className="grid h-7 w-7 shrink-0 place-items-center rounded-control border border-hairline text-ink-faint transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary"
      >
        {copied ? (
          <CheckIcon className="h-4 w-4 text-accent-text" />
        ) : (
          <CopyIcon className="h-4 w-4" />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}

export function AboutSection() {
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
                <p className="font-mono text-[11px] text-ink-faint">Access badge</p>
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
                <dt className="font-mono text-[11px] leading-5 text-ink-faint">ID</dt>
                <dd className="font-mono text-[11px] leading-5 text-ink-secondary">AHA-2026</dd>
              </div>
              <div className="grid grid-cols-[52px_1fr] gap-3">
                <dt className="font-mono text-[11px] leading-5 text-ink-faint">Scope</dt>
                <dd className="font-mono text-[11px] leading-5 text-ink-secondary">
                  Intune · Entra ID · AWS
                </dd>
              </div>
              {profile.availability && (
                <div className="grid grid-cols-[52px_1fr] gap-3">
                  <dt className="font-mono text-[11px] leading-5 text-ink-faint">Status</dt>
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
            Contact
          </h2>
          <ul className="mt-3 border-t border-hairline">
            {profile.links.map((link) => {
              const Icon = linkIcons[link.icon];
              const external = link.href.startsWith("http");
              return (
                <li
                  key={link.label}
                  className="flex items-center gap-2 border-b border-hairline py-2"
                >
                  <span className="w-[64px] shrink-0 font-mono text-[11px] text-ink-faint">
                    {link.label}
                  </span>
                  <a
                    href={link.href}
                    {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    className="group flex min-w-0 flex-1 items-center gap-2 text-[13px] text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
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

        <section aria-labelledby="education-heading">
          <h2 id="education-heading" className="text-[13px] font-medium text-ink-primary">
            Education
          </h2>
          <ul className="mt-3 border-t border-hairline">
            {education.map((item) => (
              <li
                key={item.degree}
                className="grid grid-cols-[92px_1fr] gap-3 border-b border-hairline py-2"
              >
                <span className="font-mono text-[11px] leading-5 text-ink-faint">
                  {item.period}
                </span>
                <span className="text-[13px] leading-5 text-ink-secondary">{item.degree}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
