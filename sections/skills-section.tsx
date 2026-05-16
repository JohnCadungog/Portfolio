import { Bot, Code2, PenTool } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type SkillsSectionProps = {
  skills: SiteContent["skills"];
};

const groupIcons = [Code2, PenTool, Bot];

export function SkillsSection({ skills }: SkillsSectionProps) {
  const marqueeSkills = skills.groups.flatMap((group) => group.skills);

  return (
    <SectionShell id="skills">
      <SectionHeading
        description={skills.description}
        eyebrow={skills.eyebrow}
        title={skills.title}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {skills.groups.map((group, index) => {
          const Icon = groupIcons[index] ?? Code2;

          return (
            <Reveal delay={index * 0.08} key={group.title}>
              <Card className="h-full rounded-[32px] p-6 md:p-7" tone={index === 1 ? "strong" : "default"}>
                <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <Icon className="size-5 text-[var(--color-accent)]" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-white">
                  {group.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-[var(--color-text-secondary)]">
                  {group.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.18}>
        <div className="marquee-shell mask-fade-x mt-10 overflow-hidden rounded-[30px] border border-white/8 bg-[rgba(255,255,255,0.02)] py-5">
          <div className="marquee-track gap-3 px-3">
            {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
              <Badge className="shrink-0" key={`${skill}-${index}`} variant="accent">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
