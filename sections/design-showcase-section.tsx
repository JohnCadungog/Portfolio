import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type DesignShowcaseSectionProps = {
  designShowcase: SiteContent["designShowcase"];
  behanceHref: string;
};

function DesignMockup({
  accentClassName,
  label,
}: {
  accentClassName: string;
  label: string;
}) {
  return (
    <div
      className={`relative min-h-[14rem] overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br ${accentClassName}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,16,0),rgba(7,10,16,0.72))]" />
      <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-[rgba(7,10,16,0.35)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.24em] text-white/70">
        {label}
      </div>
      <div className="absolute inset-x-5 bottom-5 space-y-3">
        <div className="rounded-[22px] border border-white/10 bg-[rgba(255,255,255,0.08)] p-4 backdrop-blur-sm">
          <div className="grid grid-cols-10 gap-3">
            <div className="col-span-6 h-24 rounded-[18px] bg-white/12" />
            <div className="col-span-4 grid gap-3">
              <div className="h-10 rounded-[14px] bg-white/10" />
              <div className="h-10 rounded-[14px] bg-black/18" />
            </div>
            <div className="col-span-10 h-4 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DesignShowcaseSection({
  designShowcase,
  behanceHref,
}: DesignShowcaseSectionProps) {
  return (
    <SectionShell id="design">
      <SectionHeading
        description={designShowcase.description}
        eyebrow={designShowcase.eyebrow}
        title={designShowcase.title}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {designShowcase.items.map((item, index) => (
          <Reveal
            className={index === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            delay={index * 0.06}
            key={item.title}
          >
            <Card
              className="flex h-full flex-col gap-5 rounded-[34px] p-6 md:p-7"
              tone={index === 0 ? "strong" : "default"}
            >
              <DesignMockup accentClassName={item.accentClassName} label={item.label} />
              <div>
                <h3 className="font-[var(--font-display)] text-2xl font-semibold tracking-[-0.04em] text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.chips.map((chip) => (
                  <Badge key={chip}>{chip}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}

        <Reveal className="lg:col-span-12" delay={0.24}>
          <Card className="rounded-[34px] p-6 md:p-8" tone="strong">
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <Badge variant="accent">External portfolio</Badge>
                <h3 className="mt-5 font-[var(--font-display)] text-3xl font-semibold tracking-[-0.04em] text-white">
                  Explore more UI/UX, branding, and visual design work on Behance.
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)]">
                  This portfolio site highlights John&apos;s blend of engineering and design thinking. His dedicated Behance profile extends that story with more visual work across mockups, graphics, and presentation-ready creative assets.
                </p>
              </div>
              <div className="flex flex-col gap-4 lg:items-end">
                <Button asChild size="lg">
                  <Link href={behanceHref} rel="noreferrer" target="_blank">
                    View Behance Portfolio
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
                <p className="max-w-sm text-sm leading-7 text-[var(--color-text-muted)] lg:text-right">
                  Behance is a strong place to feature ongoing visual experiments, design studies, and future portfolio case studies.
                </p>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </SectionShell>
  );
}
