import { BriefcaseBusiness, GraduationCap, Sparkles } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type ExperienceSectionProps = {
  experience: SiteContent["experience"];
};

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <SectionShell id="experience">
      <div className="grid gap-12 xl:grid-cols-[0.92fr_1.08fr]">
        <Reveal>
          <SectionHeading
            description={experience.description}
            eyebrow={experience.eyebrow}
            title={experience.title}
          />

          <Card className="mt-8 rounded-[32px] p-6 md:p-7">
            <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
              <Sparkles className="size-4 text-[var(--color-accent)]" />
              Career summary
            </div>
            <p className="mt-4 text-base leading-8 text-[var(--color-text-secondary)]">
              {experience.summary}
            </p>
          </Card>

          <Card className="mt-6 rounded-[32px] p-6 md:p-7" tone="strong">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <GraduationCap className="size-5 text-[var(--color-accent)]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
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
              </div>
            </div>
          </Card>
        </Reveal>

        <div className="grid gap-6">
          {experience.items.map((item, index) => (
            <Reveal delay={0.08 * index} key={item.company}>
              <div className="relative pl-8 before:absolute before:bottom-[-1.5rem] before:left-[0.4rem] before:top-6 before:w-px before:bg-[linear-gradient(180deg,rgba(94,194,255,0.45),rgba(255,255,255,0.04))] last:before:hidden">
                <span className="absolute left-0 top-5 flex size-4 items-center justify-center rounded-full border border-[rgba(94,194,255,0.36)] bg-[var(--color-bg)]">
                  <span className="size-2 rounded-full bg-[var(--color-accent)]" />
                </span>
                <Card className="rounded-[32px] p-6 md:p-7" tone="strong">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
                        <BriefcaseBusiness className="size-4 text-[var(--color-accent)]" />
                        {item.period}
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">
                        {item.role}
                      </h3>
                      <p className="mt-2 text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                        {item.company}
                      </p>
                    </div>
                    <Badge variant="accent">{item.stack[0]}</Badge>
                  </div>

                  <p className="mt-6 text-base leading-8 text-[var(--color-text-secondary)]">
                    {item.summary}
                  </p>

                  <div className="mt-6 grid gap-3">
                    {item.highlights.map((highlight) => (
                      <div
                        className="rounded-[22px] border border-white/8 bg-black/18 px-4 py-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                        key={highlight}
                      >
                        {highlight}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.stack.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </Card>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.18}>
            <Card className="rounded-[32px] p-6 md:p-7">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                Skills Snapshot
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {experience.spotlightSkills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
