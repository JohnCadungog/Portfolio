import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionShell } from "@/components/ui/section-shell";
import { withBasePath } from "@/lib/base-path";

type HomeExperienceSectionProps = {
  content: SiteContent;
};

const timeline = [
  {
    title: "Associate Software Engineer",
    subtitle: "Accenture",
    period: "Latest",
    description:
      "Built and supported Java/Spring backend features, API integration work, and Agile team delivery.",
  },
  {
    title: "OJT Trainee",
    subtitle: "Pixel8 (Internship)",
    period: "Before Accenture",
    description:
      "Contributed to practical development tasks while strengthening frontend and backend fundamentals.",
  },
  {
    title: "Bachelor of Science in Computer Science",
    subtitle: "Cebu Institute of Technology - University",
    period: "2020 - 2025",
    description: "Completed CS degree and strengthened engineering foundations in software development.",
  },
  {
    title: "First Hello World",
    subtitle: "Programming Journey Started",
    period: "2019",
    description: "Started coding journey and continued building projects across software and UI/UX.",
  },
];

const stackGroups = [
  { title: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Python", "Java", "Spring Boot", "PostgreSQL", "MongoDB"] },
  { title: "DevOps & Cloud", items: ["AWS", "Docker", "Kubernetes", "GitHub Actions"] },
];

export function HomeExperienceSection({ content }: HomeExperienceSectionProps) {
  const recentProjects = content.projects.items.slice(0, 4);

  return (
    <SectionShell id="experience">
      <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <Card className="rounded-[30px] border border-white/10 bg-[rgba(10,12,18,0.95)] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.2)]" tone="strong">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">About</p>
                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.25vw,3.4rem)] font-semibold tracking-[-0.04em] text-white">
                  {content.about.title}
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)]">
                  {content.about.description}
                </p>
              </div>
              <div className="relative h-[5.5rem] w-[5.5rem] overflow-hidden rounded-[26px] border border-white/10 bg-slate-950/80">
                <Image
                  alt={content.profile.name}
                  src={withBasePath(content.profile.heroImageSrc)}
                  fill
                  sizes="88px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-8 space-y-4 text-sm leading-7 text-[var(--color-text-secondary)]">
              {content.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Card>

          <Card className="rounded-[30px] border border-white/10 bg-[rgba(10,12,18,0.92)] p-8" tone="strong">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Tech Stack</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">Relevant tools and languages</h3>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  View All
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {stackGroups.map((group) => (
                  <div key={group.title}>
                    <p className="text-sm font-semibold text-white">{group.title}</p>
                    <div className="mt-3 space-y-2">
                      {group.items.map((item) => (
                        <Badge key={item} variant="accent">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="rounded-[30px] border border-white/10 bg-[rgba(10,12,18,0.95)] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.16)]" tone="strong">
            <div className="space-y-6 rounded-[26px] border border-white/10 bg-[rgba(255,255,255,0.05)] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Access Card</p>
                  <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">DEVS ONE HUNDRED</h3>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  BRYL
                </div>
              </div>

              <div className="grid gap-3 text-sm text-[var(--color-text-secondary)]">
                <div className="flex items-center justify-between text-white/70">
                  <span>Founding member</span>
                  <span className="font-medium text-white">BRYL</span>
                </div>
                <div className="flex items-center justify-between text-white/70">
                  <span>Developer</span>
                  <span className="font-medium text-white">John Cadungog</span>
                </div>
                <div className="h-px bg-white/10" />
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">Award</p>
                <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
                  Winner of the annual developer challenge for impactful public sector innovation.
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[24px] bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-[0_20px_60px_rgba(145,92,255,0.24)]">
              I&apos;m part of PH100
            </div>
          </Card>

          <Card className="rounded-[30px] border border-white/10 bg-[rgba(10,12,18,0.95)] p-8" tone="strong">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Experience</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Career highlights</h3>
              </div>
              <Button asChild size="sm" variant="secondary">
                <Link href="/johncadungog/softwareengineer">
                  View All
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-8 space-y-6">
              {timeline.map((item) => (
                <article key={item.title} className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">{item.subtitle}</p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">{item.period}</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">{item.description}</p>
                </article>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-14" id="recent-projects">
        <div className="flex items-end justify-between gap-4">
          <h3 className="font-[var(--font-display)] text-3xl font-semibold tracking-[-0.04em] text-[var(--color-text-primary)]">
            Recent Projects
          </h3>
          <Button asChild size="sm" variant="secondary">
            <Link href="/johncadungog/softwareengineer">
              View All
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {recentProjects.map((project) => (
            <Card className="rounded-[26px] p-5" key={project.title} tone="strong">
              {project.imageSrc ? (
                <div className="relative mb-4 h-44 overflow-hidden rounded-[18px] border border-[var(--color-border)]">
                  <Image
                        alt={project.imageAlt ?? project.title}
                        className="object-cover"
                        fill
                        sizes="(min-width: 1024px) 40vw, 94vw"
                    src={withBasePath(project.imageSrc)}
                  />
                </div>
              ) : null}
              <p className="text-lg font-semibold text-[var(--color-text-primary)]">{project.title}</p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">{project.description}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-14" id="certifications">
        <h3 className="font-[var(--font-display)] text-3xl font-semibold tracking-[-0.04em] text-[var(--color-text-primary)]">
          Recent Certifications & Trainings
        </h3>
        <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
          Placeholder section. Certifications and training records will be added here soon.
        </p>
      </div>
    </SectionShell>
  );
}
