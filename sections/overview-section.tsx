import { BriefcaseBusiness, GraduationCap, Layers3 } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type OverviewSectionProps = {
  about: SiteContent["about"];
  experience: SiteContent["experience"];
};

export function OverviewSection({
  about,
  experience,
}: OverviewSectionProps) {
  return (
    <SectionShell id="overview">
      <SectionHeading
        description="A simpler introduction that helps clients and hiring teams quickly understand what John does best."
        eyebrow="Overview"
        title="One person, two strong capabilities, and a clear delivery mindset."
      />

      <div className="mt-10 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <Card className="rounded-[34px] p-6 md:p-8" tone="strong">
            <Badge variant="accent">What John brings</Badge>
            <div className="mt-5 space-y-5">
              <p className="text-base leading-8 text-[var(--color-text-secondary)]">
                {about.paragraphs[0]}
              </p>
              <p className="text-base leading-8 text-[var(--color-text-secondary)]">
                {about.paragraphs[1]}
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="p-2">
                <Layers3 className="size-5 text-[var(--color-accent)]" />
                <p className="mt-4 text-sm font-medium text-white">Full-stack delivery</p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">
                  Backend systems, APIs, web applications, and maintainable structure.
                </p>
              </div>
              <div className="p-2">
                <BriefcaseBusiness className="size-5 text-[var(--color-accent)]" />
                <p className="mt-4 text-sm font-medium text-white">UI/UX understanding</p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">
                  Website UI, visual hierarchy, branding, and clearer user journeys.
                </p>
              </div>
              <div className="p-2">
                <GraduationCap className="size-5 text-[var(--color-accent)]" />
                <p className="mt-4 text-sm font-medium text-white">AI-assisted workflow</p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">
                  Faster delivery with human judgment, quality control, and product focus.
                </p>
              </div>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid gap-6">
            {experience.items.map((item) => (
              <article className="border-l border-white/12 pl-5" key={item.company}>
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  {item.period}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.role}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {item.company}
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {item.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.slice(0, 5).map((stackItem) => (
                    <Badge key={stackItem}>{stackItem}</Badge>
                  ))}
                </div>
              </article>
            ))}

            <Card className="scroll-mt-32 rounded-[30px] p-6" id="school" tone="strong">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                Education
              </p>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {experience.education.degree}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">
                {experience.education.institution}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="accent">{experience.education.period}</Badge>
                <Badge>{experience.education.achievement}</Badge>
              </div>
            </Card>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
