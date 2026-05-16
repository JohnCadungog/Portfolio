"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type ProjectsSectionProps = {
  projects: SiteContent["projects"];
};

function ProjectVisual({
  accentClassName,
  label,
}: {
  accentClassName: string;
  label: string;
}) {
  return (
    <div
      className={cn(
        "relative h-56 overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-br",
        accentClassName,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,18,0),rgba(6,10,18,0.85))]" />
      <div className="absolute left-5 top-5 flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-rose-300/90" />
        <span className="size-2.5 rounded-full bg-amber-300/90" />
        <span className="size-2.5 rounded-full bg-emerald-300/90" />
      </div>
      <div className="absolute inset-x-5 top-12 rounded-[22px] border border-white/10 bg-[rgba(6,10,18,0.38)] p-4 backdrop-blur-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-white/60">Preview</p>
            <p className="mt-2 text-sm font-medium text-white">{label}</p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-white/70">
            Portfolio
          </div>
        </div>
        <div className="mt-5 grid grid-cols-12 gap-3">
          <div className="col-span-7 h-[4.5rem] rounded-[18px] bg-white/10" />
          <div className="col-span-5 h-[4.5rem] rounded-[18px] bg-white/6" />
          <div className="col-span-4 h-4 rounded-full bg-white/30" />
          <div className="col-span-8 h-4 rounded-full bg-white/14" />
          <div className="col-span-12 h-20 rounded-[20px] bg-black/20" />
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-[20px] border border-white/10 bg-[rgba(5,7,11,0.4)] px-4 py-3 backdrop-blur-sm">
        <p className="text-xs uppercase tracking-[0.22em] text-white/65">Case Snapshot</p>
        <Sparkles className="size-4 text-[var(--color-accent)]" />
      </div>
    </div>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState(projects.filters[0]);
  const [isPending, startTransition] = useTransition();

  const visibleProjects =
    activeFilter === "All"
      ? projects.items
      : projects.items.filter((project) => project.filters.includes(activeFilter));

  return (
    <SectionShell id="projects">
      <SectionHeading
        description={projects.description}
        eyebrow={projects.eyebrow}
        title={projects.title}
      />

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {projects.filters.map((filter) => {
            const isActive = filter === activeFilter;

            return (
              <button
                aria-pressed={isActive}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-all duration-300",
                  isActive
                    ? "border-[rgba(94,194,255,0.32)] bg-[rgba(94,194,255,0.12)] text-white"
                    : "border-white/8 bg-white/[0.02] text-[var(--color-text-secondary)] hover:border-white/14 hover:text-white",
                )}
                key={filter}
                type="button"
                onClick={() => {
                  startTransition(() => {
                    setActiveFilter(filter);
                  });
                }}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[var(--color-text-muted)]">
          {isPending ? "Refreshing project view..." : `${visibleProjects.length} projects in view`}
        </p>
      </div>

      <motion.div
        className="mt-10 grid gap-6 lg:grid-cols-2"
        layout
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.article
              animate={{ opacity: 1, y: 0 }}
              className="h-full"
              exit={{ opacity: 0, y: 18 }}
              initial={{ opacity: 0, y: 24 }}
              key={project.title}
              layout
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="flex h-full flex-col gap-6 rounded-[34px] p-6 md:p-7" tone="strong">
                <ProjectVisual
                  accentClassName={project.accentClassName}
                  label={project.visualLabel}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{project.categoryLabel}</Badge>
                  {project.filters.slice(0, 2).map((filter) => (
                    <Badge key={filter} variant="muted">
                      {filter}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-3">
                  <h3 className="font-[var(--font-display)] text-2xl font-semibold tracking-[-0.04em] text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                    {project.role}
                  </p>
                  <p className="text-base leading-8 text-[var(--color-text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="grid gap-3">
                  {project.highlights.map((highlight) => (
                    <div
                      className="rounded-[20px] border border-white/8 bg-white/[0.02] px-4 py-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                      key={highlight}
                    >
                      {highlight}
                    </div>
                  ))}
                </div>

                <div className="mt-auto flex flex-col gap-5">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tool) => (
                      <Badge key={tool}>{tool}</Badge>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button asChild variant="secondary">
                      <Link href="#contact">
                        {project.ctaLabel}
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </Button>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      Built to demonstrate both product thinking and technical range.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionShell>
  );
}
