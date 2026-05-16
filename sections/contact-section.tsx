import Link from "next/link";
import { ArrowUpRight, Link2, Mail, MapPin, Palette, Phone } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type ContactSectionProps = {
  profile: SiteContent["profile"];
  contact: SiteContent["contact"];
};

const contactIcons = [Mail, Phone, Link2, Palette, MapPin];
const socialIcons = {
  LinkedIn: Link2,
  Behance: Palette,
  Email: Mail,
};

export function ContactSection({ profile, contact }: ContactSectionProps) {
  return (
    <SectionShell id="contact" className="pb-20">
      <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionHeading
            description={contact.description}
            eyebrow={contact.eyebrow}
            title={contact.title}
          />

          <Card className="mt-8 rounded-[34px] p-6 md:p-7" tone="strong">
            <Badge variant="accent">Direct details</Badge>
            <p className="mt-5 text-sm leading-7 text-[var(--color-text-secondary)]">
              {contact.availability}
            </p>
            <div className="mt-6 space-y-3">
              {contact.links.map((link, index) => {
                const Icon = contactIcons[index] ?? Mail;

                return (
                  <Link
                    className="flex items-start gap-3 rounded-2xl px-1 py-1 transition-colors hover:text-[var(--color-text-primary)]"
                    href={link.href}
                    key={link.label}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                  >
                    <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)]">
                      <Icon className="size-4 text-[var(--color-accent)]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">{link.label}</p>
                      <p className="mt-1 break-words text-sm leading-7 text-[var(--color-text-secondary)]">{link.value}</p>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {contact.socials.map((social) => {
                const Icon = socialIcons[social.label as keyof typeof socialIcons] ?? ArrowUpRight;

                return (
                  <Button asChild key={social.label} variant="secondary">
                    <Link
                      href={social.href}
                      rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                    >
                      <Icon className="size-4" />
                      {social.label}
                    </Link>
                  </Button>
                );
              })}
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="rounded-[34px] p-6 md:p-8" tone="strong">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  Start a conversation
                </p>
                <h3 className="mt-3 font-[var(--font-display)] text-3xl font-semibold tracking-[-0.04em] text-[var(--color-text-primary)]">
                  Thoughtful products start with a clear brief.
                </h3>
              </div>
              <Badge>{profile.location}</Badge>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)]">
              Share the kind of software build, website UI/UX project, or hybrid role you have in mind. John can move between design and implementation conversations with ease.
            </p>

            <div className="mt-8">
              <ContactForm email={profile.email} />
            </div>
          </Card>
        </Reveal>
      </div>
    </SectionShell>
  );
}
