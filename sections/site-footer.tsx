import Link from "next/link";
import { ArrowUpRight, Link2, Mail, Palette } from "lucide-react";

import type { SiteContent } from "@/types/site";

type SiteFooterProps = {
  profile: SiteContent["profile"];
  navigation: SiteContent["navigation"];
};

const footerSocials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/john-cadungog-480a5430a/",
    icon: Link2,
  },
  {
    label: "Behance",
    href: "https://www.behance.net/johncadungog1",
    icon: Palette,
  },
  {
    label: "Email",
    href: "mailto:johnlocay2@gmail.com",
    icon: Mail,
  },
];

export function SiteFooter({ profile, navigation }: SiteFooterProps) {
  return (
    <footer className="relative px-4 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="glow-divider mb-8" />
        <div className="flex flex-col gap-8 rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-6 py-8 backdrop-blur-sm lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-[var(--font-display)] text-2xl font-semibold tracking-[-0.04em] text-[var(--color-text-primary)]">
              {profile.name}
            </p>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              {profile.title}
            </p>
            <p className="mt-4 text-sm text-[var(--color-text-muted)]">
              (c) {new Date().getFullYear()} John Cadungog. Cleanly structured for software engineering and website UI/UX opportunities.
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:items-end">
            <nav className="flex flex-wrap gap-4 text-sm text-[var(--color-text-secondary)]">
              {navigation.map((item) => (
                <Link className="transition-colors hover:text-[var(--color-text-primary)]" href={item.href} key={item.id}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap gap-3">
              {footerSocials.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
                    href={social.href}
                    key={social.label}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                  >
                    <Icon className="size-4" />
                    {social.label}
                    <ArrowUpRight className="size-4" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
