import { BrainCircuit, Layers3, PenTool } from "lucide-react";
import Image from "next/image";

import type { SiteContent } from "@/types/site";
import { withBasePath } from "@/lib/base-path";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type AboutSectionProps = {
  about: SiteContent["about"];
};

const accentIcons = [Layers3, PenTool, BrainCircuit];

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <SectionShell id="about">
      <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <Reveal>
          <SectionHeading
            description={about.description}
            eyebrow={about.eyebrow}
            title={about.title}
          />

          <div className="mt-8 space-y-6">
            {about.paragraphs.map((paragraph, index) => (
              <p
                className="max-w-2xl text-base leading-8 text-[var(--color-text-secondary)]"
                key={paragraph}
              >
                {paragraph}
                {index === about.paragraphs.length - 1 ? null : ""}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <Card className="relative overflow-hidden rounded-[34px] p-7 md:p-8" tone="strong">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(94,194,255,0.16),transparent_32%),radial-gradient(circle_at_75%_80%,rgba(126,107,255,0.18),transparent_34%)]" />

            <div className="relative">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                    Editorial Snapshot
                  </p>
                  <h3 className="mt-3 font-[var(--font-display)] text-2xl font-semibold tracking-[-0.04em] text-white">
                    Technical execution with visual empathy.
                  </h3>
                </div>
                <div className="flex items-center justify-center">
                  <div className="relative h-[4.5rem] w-[4.5rem] overflow-hidden rounded-[12px] border border-white/8 bg-gradient-to-br from-black/60 to-black/30">
                    <Image
                      alt="John Cadungog"
                      src={withBasePath("/images/profile/john-cadungog.png")}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] border border-white/10 bg-[rgba(255,255,255,0.03)] p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  {about.stats.map((stat, index) => {
                    const Icon = accentIcons[index] ?? Layers3;

                    return (
                      <div
                        className="rounded-[24px] border border-white/8 bg-black/20 p-4"
                        key={stat.label}
                      >
                        <Icon className="size-5 text-[var(--color-accent)]" />
                        <p className="mt-4 text-sm font-medium text-white">{stat.value}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                          {stat.label}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                          {stat.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-[24px] border border-white/8 bg-[linear-gradient(135deg,rgba(94,194,255,0.12),rgba(126,107,255,0.08))] p-5">
                  <Badge variant="accent">Human-led workflow</Badge>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--color-text-secondary)]">
                    John uses AI tools to accelerate research, ideation, and production support while keeping decisions grounded in product context, design judgment, and human creativity.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </SectionShell>
  );
}
