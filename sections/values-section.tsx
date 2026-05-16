import {
  Bot,
  Layers3,
  MousePointerSquareDashed,
  ScanSearch,
  Sparkles,
  Users2,
} from "lucide-react";

import type { SiteContent } from "@/types/site";
import { Reveal } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";

type ValuesSectionProps = {
  values: SiteContent["values"];
};

const valueIcons = [ScanSearch, Sparkles, Layers3, Users2, MousePointerSquareDashed, Bot];

export function ValuesSection({ values }: ValuesSectionProps) {
  return (
    <SectionShell id="values">
      <SectionHeading
        description={values.description}
        eyebrow={values.eyebrow}
        title={values.title}
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {values.items.map((item, index) => {
          const Icon = valueIcons[index] ?? Sparkles;

          return (
            <Reveal delay={index * 0.05} key={item.title}>
              <Card className="h-full rounded-[30px] p-6 md:p-7">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <Icon className="size-5 text-[var(--color-accent)]" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-8 text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
