import type { SiteContent } from "@/types/site";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type SummarySectionProps = {
  summary: SiteContent["summary"];
};

export function SummarySection({ summary }: SummarySectionProps) {
  return (
    <SectionShell id="summary">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <SectionHeading
            description={summary.description}
            eyebrow={summary.eyebrow}
            title={summary.title}
          />

          <Card className="mt-8 rounded-[34px] p-7 md:p-8" tone="strong">
            <Badge variant="accent">Value proposition</Badge>
            <blockquote className="mt-6 font-[var(--font-display)] text-[clamp(1.9rem,3.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.05em] text-white text-balance">
              “{summary.quote}”
            </blockquote>
          </Card>
        </Reveal>

        <div className="grid gap-6">
          {summary.pillars.map((pillar, index) => (
            <Reveal delay={index * 0.07} key={pillar.title}>
              <Card className="rounded-[30px] p-6 md:p-7">
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  Pillar {index + 1}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-[var(--color-text-secondary)]">
                  {pillar.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
