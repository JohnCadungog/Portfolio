import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionShell } from "@/components/ui/section-shell";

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
  { title: "Frontend", items: ["React", "Vue.js", "HTML", "CSS", "JavaScript"] },
  { title: "Backend", items: ["Java", "Spring Boot", "REST APIs", "SQL", "MySQL", "Python", "C#"] },
  { title: "Tools", items: ["Git", "Figma", "Canva", "Photoshop", "n8n", "ChatGPT"] },
];

export function HomeExperienceSection({ content }: HomeExperienceSectionProps) {
  const recentProjects = content.projects.items.slice(0, 4);

  return (
    <SectionShell id="experience">
      <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">About</p>
          <h2 className="mt-3 font-[var(--font-display)] text-[clamp(2.1rem,4vw,3.2rem)] font-semibold tracking-[-0.05em] text-[var(--color-text-primary)]">
            Software Engineer and UI/UX Designer with full-stack and product-focused experience.
          </h2>
          <div className="mt-5 space-y-4 text-base leading-8 text-[var(--color-text-secondary)]">
            <p>
              I work across backend systems, APIs, and frontend interfaces, with hands-on experience in Java,
              Spring Boot, React, Vue, and SQL-driven applications. My recent role at Accenture strengthened my
              engineering discipline in structured, enterprise-level delivery.
            </p>
            <p>
              Alongside engineering, I build UI/UX and visual design outputs that are clear, usable, and build-ready.
              I combine implementation quality with design awareness so projects are both technically dependable and
              visually strong.
            </p>
          </div>
        </div>

        <Card className="rounded-[30px] p-6" tone="strong">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Tech Stack</p>
          <div className="mt-5 space-y-6">
            {stackGroups.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-medium text-[var(--color-text-primary)]">{group.title}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="accent">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-14">
        <h3 className="font-[var(--font-display)] text-3xl font-semibold tracking-[-0.04em] text-[var(--color-text-primary)]">
          Experience
        </h3>
        <div className="mt-6 space-y-6">
          {timeline.map((item) => (
            <article
              className="border-l border-[var(--color-border-strong)] pl-5"
              id={item.subtitle.includes("Cebu Institute") ? "school" : undefined}
              key={item.title}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">{item.period}</p>
              <h4 className="mt-2 text-xl font-semibold text-[var(--color-text-primary)]">{item.title}</h4>
              <p className="mt-1 text-sm uppercase tracking-[0.15em] text-[var(--color-text-muted)]">{item.subtitle}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">{item.description}</p>
            </article>
          ))}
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
                    src={project.imageSrc}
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
