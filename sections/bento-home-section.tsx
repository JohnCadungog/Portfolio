"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  MoonStar,
  Rocket,
  Send,
  Sparkles,
  SunMedium,
  Wrench,
} from "lucide-react";

import { withBasePath } from "@/lib/base-path";
import type { SiteContent } from "@/types/site";

type BentoHomeSectionProps = {
  content: SiteContent;
};

type Theme = "dark" | "light";

const STORAGE_KEY = "jc-portfolio-theme";

function setDocumentTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function BentoHomeSection({ content }: BentoHomeSectionProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
  });
  const [expandedExperience, setExpandedExperience] = useState<Record<string, boolean>>({});
  const [showAllProjects, setShowAllProjects] = useState(false);
  const projectsScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDocumentTheme(theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const featuredProjects = content.projects.items;
  const allProjectCards = [
    ...content.projects.items.map((project) => ({
      title: project.title,
      description: project.description,
      role: project.role,
      stack: project.stack,
      highlights: project.highlights,
      imageSrc: project.imageSrc,
      imageAlt: project.imageAlt,
      categoryLabel: project.categoryLabel,
      href: project.href,
    })),
    ...content.designShowcase.items.map((project) => ({
      title: project.title,
      description: project.description,
      role: project.label,
      stack: project.chips,
      highlights: [],
      imageSrc: project.imageSrc,
      imageAlt: project.imageAlt,
      categoryLabel: "UI/UX",
      href: project.href,
    })),
  ];

  function toggleExperience(key: string) {
    setExpandedExperience((current) => ({ ...current, [key]: !current[key] }));
  }

  function goPrevProject() {
    projectsScrollRef.current?.scrollBy({ left: -260, behavior: "smooth" });
  }

  function goNextProject() {
    projectsScrollRef.current?.scrollBy({ left: 260, behavior: "smooth" });
  }

  return (
    <>
      <style jsx global>{`
        @keyframes project-float {
          0%,
          100% {
            transform: translateY(-50%) translateY(0px);
          }
          50% {
            transform: translateY(-50%) translateY(-3px);
          }
        }
      `}</style>
      <main className="relative isolate overflow-hidden bg-[var(--color-bg)] px-6 pb-16 pt-28 text-[var(--color-text-primary)] md:px-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage: "linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)",
          }}
        />
      <div className="relative z-10">
        <div className="fixed inset-x-0 top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:px-8">
            <div className="flex items-center gap-2">
              <p className="text-lg font-semibold md:text-xl">{content.profile.name}</p>
              <CheckCircle2 className="size-4 text-[var(--color-accent)]" />
            </div>
            <div className="hidden items-center gap-6 text-sm md:flex">
              {content.navigation.map((item) => (
                <Link className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]" href={item.href} key={item.id}>
                  {item.label}
                </Link>
              ))}
              <a
                className="rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface-strong)] px-4 py-2 font-medium hover:border-[var(--color-accent)]"
                href={withBasePath(content.profile.resumeHref)}
                rel="noreferrer"
                target="_blank"
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-12">
        <section className="isolate relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)]/55 p-6 md:col-span-12 md:p-8 backdrop-blur-sm">
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-cover bg-center opacity-50"
            style={{
              backgroundImage: `linear-gradient(rgba(10, 14, 24, 0.20), rgba(10, 14, 24, 0.20)), url('${withBasePath("/images/background.png")}')`,
              backgroundBlendMode: "multiply",
            }}
          />
          <div className="absolute inset-0 z-0 bg-[var(--color-bg-elevated)]/12" />
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center">
            <div className="relative mx-auto h-40 w-40 shrink-0 overflow-hidden rounded-xl border-2 border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] md:mx-0 md:h-48 md:w-48">
              <Image
                alt={content.profile.name}
                className="object-cover object-top"
                fill
                priority
                sizes="192px"
                src={withBasePath(content.profile.heroImageSrc)}
              />
            </div>
            <div className="flex-1 space-y-3 text-center md:text-left">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="text-3xl font-bold md:text-5xl">{content.profile.name}</h1>
                  <p className="text-base text-[var(--color-text-secondary)] md:text-lg">{content.profile.title}</p>
                </div>
                <button
                  aria-label="Toggle theme"
                  className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-3"
                  type="button"
                  onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
                >
                  {theme === "dark" ? <SunMedium className="size-5" /> : <MoonStar className="size-5" />}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[var(--color-text-secondary)] md:justify-start">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-4" />
                  {content.profile.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="size-4" />
                  {content.profile.email}
                </span>
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-1 md:justify-start">
                <Link
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-text-primary)] px-4 py-2 text-sm font-semibold text-[var(--color-bg)]"
                  href="/#contact"
                >
                  <Calendar className="size-4" />
                  Schedule a Call
                </Link>
                <a
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-4 py-2 text-sm"
                  href={`mailto:${content.profile.email}`}
                >
                  <Send className="size-4" />
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="md:col-span-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 md:p-8">
          <div className="mb-4 flex items-center gap-2">
            <BriefcaseBusiness className="size-5 text-[var(--color-accent)]" />
            <h2 className="text-2xl font-semibold md:text-3xl">Career Summary</h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-[var(--color-text-secondary)] md:text-base">
            <p>{content.experience.summary}</p>
            <p>{content.profile.intro}</p>
          </div>
        </section>

        <section className="md:col-span-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
            <Image
              alt={`${content.profile.name} ${theme === "dark" ? "dark mode" : "light mode"} profile image`}
              className="object-cover"
              fill
              key={theme}
              sizes="(max-width: 768px) 100vw, 33vw"
              src={withBasePath(theme === "dark" ? "/images/profile/end.png" : "/images/profile/first.png")}
            />
          </div>
        </section>

        <section className="md:col-span-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 md:p-8" id="experience">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BriefcaseBusiness className="size-5 text-[var(--color-accent)]" />
              <h2 className="text-2xl font-semibold md:text-3xl">Professional Journey</h2>
            </div>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--color-bg-elevated)] via-[var(--color-bg-elevated)]/92 to-transparent" />
            <div className="max-h-[34rem] overflow-y-auto pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="relative space-y-6 pl-8 before:absolute before:bottom-1 before:left-3 before:top-2 before:w-px before:bg-[var(--color-border-strong)]">
                {content.experience.items.map((item, index) => {
                  const key = `${item.company}-${item.role}`;
                  const isExpanded = Boolean(expandedExperience[key]);
                  return (
                    <article className="relative" key={key}>
                      <div className="absolute -left-8 top-1.5 flex size-6 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)]">
                        <span className={`size-2 rounded-full ${index === 0 ? "bg-[var(--color-accent)]" : "bg-[var(--color-text-muted)]"}`} />
                      </div>
                      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-5">
                        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                          <div className="space-y-1">
                            <h3 className="text-lg font-semibold leading-tight">{item.company}</h3>
                            <p className={`${index === 0 ? "text-[var(--color-accent)]" : "text-[var(--color-text-secondary)]"} text-sm font-medium leading-snug`}>
                              {item.role}
                            </p>
                          </div>
                          <span className="w-fit rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 text-xs text-[var(--color-text-secondary)]">
                            {item.period}
                          </span>
                        </div>
                        <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{item.summary}</p>
                        <div className={`${isExpanded ? "mt-4" : "mt-3"} space-y-1.5`}>
                          {isExpanded ? (
                            <ul className="space-y-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                              {item.highlights.map((highlight) => (
                                <li className="list-disc pl-1.5 marker:text-[var(--color-accent)]" key={highlight}>
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                        <div className="mt-4 flex justify-end">
                          <button
                            aria-expanded={isExpanded}
                            className="inline-flex items-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] p-1.5 text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                            type="button"
                            onClick={() => toggleExperience(key)}
                          >
                            <ChevronDown className={`size-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
                <article className="relative" id="school">
                  <div className="absolute -left-8 top-1.5 flex size-6 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)]">
                    <span className="size-2 rounded-full bg-[var(--color-text-muted)]" />
                  </div>
                  <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-4">
                    <h3 className="text-lg font-semibold">{content.experience.education.institution}</h3>
                    <p className="text-sm font-medium text-[var(--color-text-secondary)]">{content.experience.education.degree}</p>
                    <p className="mt-1 text-xs text-[var(--color-text-muted)]">{content.experience.education.period}</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="md:col-span-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 md:p-8">
          <div className="mb-6 flex items-center gap-2">
            <Wrench className="size-5 text-[var(--color-accent)]" />
            <h2 className="text-2xl font-semibold md:text-3xl">Tech Stack</h2>
          </div>
          <div className="space-y-7">
            {content.skills.groups.map((group) => (
              <div className="space-y-3" key={group.title}>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">{group.title}</p>
                  {group.description ? <p className="text-xs leading-5 text-[var(--color-text-secondary)]">{group.description}</p> : null}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.slice(0, 8).map((skill) => (
                    <span
                      className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-2 py-1 font-mono text-xs text-[var(--color-text-secondary)]"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="md:col-span-12" id="recent-projects">
          <div className="mb-4 flex items-center justify-between gap-4 px-1">
            <div className="flex items-center gap-2">
              <Rocket className="size-5 text-[var(--color-accent)]" />
              <h2 className="text-2xl font-semibold md:text-3xl">Featured Projects</h2>
            </div>
            <button
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              type="button"
              onClick={() => setShowAllProjects((current) => !current)}
            >
              {showAllProjects ? "Show carousel" : "View all"}
            </button>
          </div>
          {showAllProjects ? (
            <div className="grid gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 md:grid-cols-2 md:p-5">
              {allProjectCards.map((project) => (
                <article
                  className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)]"
                  key={`${project.categoryLabel}-${project.title}`}
                >
                  <div className="grid gap-4 p-4 md:grid-cols-[11rem_1fr]">
                    <div className="relative min-h-40 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]/60">
                      {project.imageSrc ? (
                        <Image
                          alt={project.imageAlt ?? project.title}
                          className="object-cover"
                          fill
                          sizes="(max-width: 768px) 100vw, 180px"
                          src={withBasePath(project.imageSrc)}
                        />
                      ) : (
                        <div className="flex h-full min-h-40 items-center justify-center px-4 text-center">
                          <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-text-muted)]">No available image</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-[var(--color-accent)]">{project.categoryLabel}</p>
                          <h3 className="mt-1 text-base font-semibold">{project.title}</h3>
                        </div>
                        {project.href && !project.href.startsWith("/#") ? (
                          <a
                            aria-label={`Open ${project.title}`}
                            className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-1.5 text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                            href={project.href}
                            rel="noreferrer"
                            target="_blank"
                          >
                            <ExternalLink className="size-4" />
                          </a>
                        ) : null}
                      </div>
                      <p className="text-xs font-medium text-[var(--color-text-muted)]">{project.role}</p>
                      <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{project.description}</p>
                      {project.highlights.length > 0 ? (
                        <ul className="space-y-1 text-xs leading-5 text-[var(--color-text-secondary)]">
                          {project.highlights.slice(0, 2).map((highlight) => (
                            <li className="list-disc pl-1.5 marker:text-[var(--color-accent)]" key={highlight}>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.stack.slice(0, 5).map((chip) => (
                          <span
                            className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-2 py-1 font-mono text-[10px] text-[var(--color-text-secondary)]"
                            key={chip}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="relative rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 md:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-14 rounded-l-xl bg-gradient-to-r from-[var(--color-bg-elevated)] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-14 rounded-r-xl bg-gradient-to-l from-[var(--color-bg-elevated)] to-transparent"
              />
              <button
                aria-label="Previous projects"
                className="absolute left-3 top-1/2 z-20 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-elevated)]/85 p-2 text-[var(--color-text-secondary)] shadow-sm backdrop-blur-sm hover:text-[var(--color-accent)]"
                style={{ animation: "project-float 3.5s ease-in-out infinite" }}
                type="button"
                onClick={goPrevProject}
              >
                <ChevronLeft className="size-4" />
              </button>
              <div
                className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-12 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                ref={projectsScrollRef}
              >
                {featuredProjects.map((project) => (
                  <article className="w-[13.5rem] shrink-0 snap-start overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] md:w-[14.25rem]" key={project.title}>
                    <div className="relative h-28 bg-[var(--color-surface-soft)]">
                      {project.imageSrc ? (
                        <Image
                          alt={project.imageAlt ?? project.title}
                          className="object-cover"
                          fill
                          sizes="280px"
                          src={withBasePath(project.imageSrc)}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center border-b border-[var(--color-border)] bg-[var(--color-bg)]/60 px-4 text-center">
                          <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-text-muted)]">No available image</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2 p-3">
                      <h3 className="line-clamp-1 text-sm font-semibold">{project.title}</h3>
                      <p className="line-clamp-2 text-xs leading-5 text-[var(--color-text-secondary)]">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.slice(0, 3).map((chip) => (
                          <span
                            className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-2 py-1 font-mono text-[10px] text-[var(--color-text-secondary)]"
                            key={chip}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <button
                aria-label="Next projects"
                className="absolute right-3 top-1/2 z-20 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-elevated)]/85 p-2 text-[var(--color-text-secondary)] shadow-sm backdrop-blur-sm hover:text-[var(--color-accent)]"
                style={{ animation: "project-float 3.5s ease-in-out infinite" }}
                type="button"
                onClick={goNextProject}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          )}
        </section>

        <section className="md:col-span-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 md:p-8">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="size-5 text-[var(--color-accent)]" />
            <h2 className="text-2xl font-semibold md:text-3xl">Education</h2>
          </div>
          <h3 className="text-lg font-semibold">{content.experience.education.institution}</h3>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{content.experience.education.degree}</p>
          <p className="mt-1 text-xs text-[var(--color-text-muted)]">{content.experience.education.period}</p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-3 py-2 text-sm">
            <Sparkles className="size-4 text-[var(--color-accent)]" />
            {content.experience.education.achievement}
          </div>
        </section>

        <section className="md:col-span-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 md:p-8" id="certifications">
          <div className="mb-4 flex items-center gap-2">
            <Wrench className="size-5 text-[var(--color-accent)]" />
            <h2 className="text-2xl font-semibold md:text-3xl">Certificates</h2>
          </div>
          <a
            className="group block rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-4 transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-bg)]"
            href="https://drive.google.com/file/d/1UDr9xUdwoJge0_qLytA2QD8PJBuUKjLG/view?usp=sharing"
            rel="noreferrer"
            target="_blank"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-wide text-[var(--color-text-muted)]">Competency Certificate</p>
                <p className="text-base font-semibold text-[var(--color-text-primary)]">BACK END DEVELOPMENT</p>
              </div>
              <ExternalLink className="size-4 text-[var(--color-text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent)]" />
            </div>
          </a>
          <a
            className="mt-3 group block rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-4 transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-bg)]"
            href="https://drive.google.com/drive/folders/1-JlgG5nL7l13-czSQxIzrM8JrFM5evWV"
            rel="noreferrer"
            target="_blank"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-wide text-[var(--color-text-muted)]">Certificate</p>
                <p className="text-base font-semibold text-[var(--color-text-primary)]">Web Development Bootcamp</p>
              </div>
              <ExternalLink className="size-4 text-[var(--color-text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent)]" />
            </div>
          </a>
        </section>
      </div>

      <footer className="mx-auto mt-16 flex w-full max-w-6xl flex-col gap-6 border-t border-[var(--color-border)] pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold">{content.profile.name}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">Built with precision using portfolio resources.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          {content.contact.socials.map((social) => (
            <a
              className="inline-flex items-center gap-1 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]"
              href={social.href}
              key={social.label}
              rel="noreferrer"
              target="_blank"
            >
              {social.label}
              <ExternalLink className="size-3" />
            </a>
          ))}
        </div>
      </footer>
      </div>
    </main>
    </>
  );
}
