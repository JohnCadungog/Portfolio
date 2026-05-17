"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, ServerCog, Workflow } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { withBasePath } from "@/lib/base-path";

type SoftwareEngineerPageProps = {
  content: SiteContent;
};

type SoftwareTab = "experience" | "projects" | "automation";

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function SoftwareEngineerPage({ content }: SoftwareEngineerPageProps) {
  const [activeTab, setActiveTab] = useState<SoftwareTab>("experience");
  const engineerIdentity =
    content.hero.identities.find((identity) => identity.id === "engineer") ??
    content.hero.identities[0];
  const engineeringProjects = content.projects.items.filter((project) =>
    project.filters.includes("Engineering"),
  );
  const engineeringExperience =
    content.experience.items.find((item) => item.company === "Accenture") ??
    content.experience.items[0];

  return (
    <>
      <SectionShell className="pt-28 sm:pt-32" id="software-engineer">
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <div>
            <Badge variant="accent">Software Engineer</Badge>
            <h1 className="mt-6 font-[var(--font-display)] text-[clamp(3rem,6vw,5rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-[var(--color-text-primary)]">
              Full-stack engineering built for real delivery.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-text-secondary)]">
              {engineerIdentity.summary}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-text-muted)]">
              {engineerIdentity.description}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/#contact">
                  Hire John
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a download href={withBasePath(content.profile.resumeHref)}>
                  <Download className="size-4" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>

          <Card className="rounded-[34px] p-6 md:p-8" tone="strong">
            <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
              <ServerCog className="size-4 text-[var(--color-accent)]" />
              Full-stack + automation stack
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {engineerIdentity.techStack.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>

            <ul className="mt-8 space-y-3 text-sm leading-7 text-[var(--color-text-secondary)]">
              {engineerIdentity.strengths.map((strength) => (
                <li className="border-l border-[var(--color-border-strong)] pl-4" key={strength}>
                  {strength}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </SectionShell>

      <SectionShell id="software-details">
        <SectionHeading
          description="Everything software-related in one place with quick tab switching."
          eyebrow="Software Details"
          title="Experience, projects, and automation profile."
        />

        <div className="mt-8 inline-flex flex-wrap rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-soft)] p-1.5">
          {[
            { id: "experience", label: "Experience" },
            { id: "projects", label: "Projects" },
            { id: "automation", label: "Automation (n8n)" },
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
              onClick={() => setActiveTab(tab.id as SoftwareTab)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence initial={false} mode="wait">
          {activeTab === "experience" ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]"
              exit={{ opacity: 0, y: 10 }}
              initial={{ opacity: 0, y: 10 }}
              key="experience"
            >
              <Card className="rounded-[30px] p-6" tone="strong">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                      {engineeringExperience.period}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold text-[var(--color-text-primary)]">
                      {engineeringExperience.role}
                    </h2>
                    <p className="mt-2 text-sm uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                      {engineeringExperience.company}
                    </p>
                  </div>
                  {engineeringExperience.logoSrc ? (
                    <Link
                      className="relative h-14 w-28 shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-2"
                      href={engineeringExperience.companyHref ?? "#"}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <Image
                        alt={`${engineeringExperience.company} logo`}
                        className="object-contain"
                        fill
                        sizes="112px"
                        src={withBasePath(engineeringExperience.logoSrc)}
                      />
                    </Link>
                  ) : null}
                </div>
                <p className="mt-5 text-base leading-8 text-[var(--color-text-secondary)]">
                  {engineeringExperience.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {engineeringExperience.stack.map((item) => (
                    <Badge key={item} variant="accent">
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>

              <div className="space-y-6">
                <div className="space-y-4">
                  {engineeringExperience.highlights.map((highlight) => (
                    <article
                      className="border-l border-[var(--color-border-strong)] pl-4 text-sm leading-7 text-[var(--color-text-secondary)]"
                      key={highlight}
                    >
                      {highlight}
                    </article>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "projects" ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 grid gap-6 lg:grid-cols-2"
              exit={{ opacity: 0, y: 10 }}
              initial={{ opacity: 0, y: 10 }}
              key="projects"
            >
              {engineeringProjects.map((project) => (
                <Card className="rounded-[30px] p-6" key={project.title} tone="strong">
                  {project.imageSrc ? (
                    <div className="relative mb-5 h-56 overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-[var(--color-surface-soft)]">
                      <Image
                        alt={project.imageAlt ?? `${project.title} screenshot`}
                        className="object-cover object-center"
                        fill
                        sizes="(min-width: 1024px) 42vw, 92vw"
                        src={withBasePath(project.imageSrc)}
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{project.categoryLabel}</Badge>
                    <Badge variant="muted">{project.role}</Badge>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                    {project.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {project.highlights.slice(0, 2).map((highlight) => (
                      <li
                        className="border-l border-[var(--color-border-strong)] pl-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                        key={highlight}
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((stackItem) => (
                      <Badge key={stackItem}>{stackItem}</Badge>
                    ))}
                  </div>
                  <div className="mt-5">
                    <Button asChild size="sm" variant="secondary">
                      <Link
                        href={project.href ?? "/#contact"}
                        rel={project.href && isExternalHref(project.href) ? "noreferrer" : undefined}
                        target={project.href && isExternalHref(project.href) ? "_blank" : undefined}
                      >
                        {project.ctaLabel}
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </motion.div>
          ) : null}

          {activeTab === "automation" ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]"
              exit={{ opacity: 0, y: 10 }}
              initial={{ opacity: 0, y: 10 }}
              key="automation"
            >
              <Card className="rounded-[30px] p-6" tone="strong">
                <div className="flex items-center gap-3">
                  <Workflow className="size-5 text-[var(--color-accent)]" />
                  <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">
                    {content.automation.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {content.automation.summary}
                </p>
                <ul className="mt-6 space-y-3">
                  {content.automation.capabilities.map((capability) => (
                    <li
                      className="border-l border-[var(--color-border-strong)] pl-4 text-sm leading-7 text-[var(--color-text-secondary)]"
                      key={capability}
                    >
                      {capability}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="rounded-[30px] p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                  Automation Stack
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {content.automation.tools.map((tool) => (
                    <Badge key={tool} variant="accent">
                      {tool}
                    </Badge>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-[var(--color-text-secondary)]">
                  n8n is included as part of the engineering profile so automation can sit beside full-stack development,
                  API design, and product delivery.
                </p>
              </Card>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </SectionShell>
    </>
  );
}
