"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Palette } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { withBasePath } from "@/lib/base-path";

type UiUxDesignerPageProps = {
  content: SiteContent;
};

type DesignTab = "experience" | "projects";

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function UiUxDesignerPage({ content }: UiUxDesignerPageProps) {
  const [activeTab, setActiveTab] = useState<DesignTab>("projects");
  const designerIdentity =
    content.hero.identities.find((identity) => identity.id === "designer") ??
    content.hero.identities[0];
  const designExperience =
    content.experience.items.find((item) => item.company === "Freelance Graphic Designer") ??
    content.experience.items[1] ??
    content.experience.items[0];

  return (
    <>
      <SectionShell className="pt-28 sm:pt-32" id="ui-ux-designer">
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <div>
            <Badge variant="accent">Website UI/UX Designer</Badge>
            <h1 className="mt-6 font-[var(--font-display)] text-[clamp(3rem,6vw,5rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-[var(--color-text-primary)]">
              UI/UX and visual design focused on clarity and conversion.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-text-secondary)]">
              {designerIdentity.summary}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-text-muted)]">
              {designerIdentity.description}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={content.profile.behanceHref} rel="noreferrer" target="_blank">
                  View Behance
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/#contact">
                  Contact John
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <Card className="rounded-[34px] p-6 md:p-8" tone="strong">
            <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
              <Palette className="size-4 text-[var(--color-accent)]" />
              Design toolkit
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {designerIdentity.techStack.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>

            <ul className="mt-8 space-y-3 text-sm leading-7 text-[var(--color-text-secondary)]">
              {designerIdentity.strengths.map((strength) => (
                <li className="border-l border-[var(--color-border-strong)] pl-4" key={strength}>
                  {strength}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </SectionShell>

      <SectionShell id="design-details">
        <SectionHeading
          description="Everything UI/UX related in one page with quick tab switching."
          eyebrow="Web Design Project Compilation"
          title="Experience and project showcase in one view."
        />

        <div className="mt-8 inline-flex flex-wrap rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-soft)] p-1.5">
          {[
            { id: "projects", label: "Projects" },
            { id: "experience", label: "Experience" },
          ].map((tab) => (
            <button
              aria-pressed={activeTab === tab.id}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition-colors",
                activeTab === tab.id
                  ? "bg-[var(--color-accent-soft)] text-[var(--color-text-primary)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
              )}
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as DesignTab)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence initial={false} mode="wait">
          {activeTab === "projects" ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 grid gap-6 lg:grid-cols-2"
              exit={{ opacity: 0, y: 10 }}
              initial={{ opacity: 0, y: 10 }}
              key="projects"
            >
              {content.designShowcase.items.map((item) => (
                <Card className="rounded-[30px] p-6" key={item.title} tone="strong">
                  {item.imageSrc ? (
                    <div className="relative mb-5 h-56 overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-[var(--color-surface-soft)]">
                        <Image
                          alt={item.imageAlt ?? `${item.title} preview`}
                          className="object-cover object-top"
                          fill
                          sizes="(min-width: 1024px) 42vw, 92vw"
                          src={withBasePath(item.imageSrc)}
                        />
                    </div>
                  ) : null}
                  <Badge variant="accent">{item.label}</Badge>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.chips.map((chip) => (
                      <Badge key={chip}>{chip}</Badge>
                    ))}
                  </div>
                  <div className="mt-5">
                    <Button asChild size="sm" variant="secondary">
                      <Link
                        href={item.href ?? "/#contact"}
                        rel={item.href && isExternalHref(item.href) ? "noreferrer" : undefined}
                        target={item.href && isExternalHref(item.href) ? "_blank" : undefined}
                      >
                        View Link
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </motion.div>
          ) : null}

          {activeTab === "experience" ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]"
              exit={{ opacity: 0, y: 10 }}
              initial={{ opacity: 0, y: 10 }}
              key="experience"
            >
              <Card className="rounded-[30px] p-6" tone="strong">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                  {designExperience.period}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-[var(--color-text-primary)]">
                  {designExperience.role}
                </h2>
                <p className="mt-2 text-sm uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                  {designExperience.company}
                </p>
                <p className="mt-5 text-base leading-8 text-[var(--color-text-secondary)]">
                  {designExperience.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {designExperience.stack.map((item) => (
                    <Badge key={item} variant="accent">
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>

              <div className="space-y-4">
                {designExperience.highlights.map((highlight) => (
                  <article
                    className="border-l border-[var(--color-border-strong)] pl-4 text-sm leading-7 text-[var(--color-text-secondary)]"
                    key={highlight}
                  >
                    {highlight}
                  </article>
                ))}
                <div className="pt-4">
                  <Button asChild>
                    <Link href={content.profile.behanceHref} rel="noreferrer" target="_blank">
                      Open Behance Portfolio
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </SectionShell>
    </>
  );
}
