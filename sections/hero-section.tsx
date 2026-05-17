"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { SiteContent } from "@/types/site";
import { withBasePath } from "@/lib/base-path";

type HeroSectionProps = {
  profile: SiteContent["profile"];
  hero: SiteContent["hero"];
};

export function HeroSection({ profile, hero }: HeroSectionProps) {

  return (
    <section className="relative overflow-hidden px-4 pt-24 pb-16 sm:px-6 lg:px-8" id="home">
      <div className="absolute inset-0">
        <div className="mesh-overlay" />
        <div className="absolute inset-0 opacity-50 grid-backdrop" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 xl:grid-cols-[1.6fr_0.8fr] xl:items-start">
          <div className="rounded-[30px] border border-white/10 bg-[rgba(6,8,16,0.95)] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.24)] sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-5">
                <div className="relative h-40 w-40 overflow-hidden rounded-[26px] border border-white/10 bg-slate-950">
                  <Image
                    alt={profile.name}
                    className="object-cover"
                    fill
                    sizes="160px"
                    src={withBasePath(profile.heroImageSrc)}
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <h1 className="text-[clamp(2.4rem,4vw,3.6rem)] font-[var(--font-display)] font-semibold tracking-[-0.04em] text-white">
                      {profile.name}
                    </h1>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.7rem] uppercase tracking-[0.28em] text-[var(--color-text-muted)]">
                      Featured
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-[var(--color-text-secondary)]">{profile.location}</p>
                    <p className="text-lg font-medium tracking-[-0.02em] text-white">{profile.title}</p>
                    <p className="max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)]">
                      {hero.supportLine}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" variant="secondary">
                  <a href={`mailto:${profile.email}`}>Send Email</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={profile.behanceHref} rel="noreferrer" target="_blank">
                    Read my blog
                  </a>
                </Button>
                <Button asChild size="lg" variant="primary">
                  <a href={withBasePath(profile.resumeHref)}>Schedule a Call</a>
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="rounded-[30px] border border-white/10 bg-[rgba(255,255,255,0.04)] p-6 shadow-[0_30px_60px_rgba(0,0,0,0.18)]" tone="strong">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Access Card</p>
                  <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">
                    DEVS ONE HUNDRED
                  </h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  BRYL
                </div>
              </div>

              <div className="mt-8 space-y-4 text-sm text-[var(--color-text-secondary)]">
                <div className="grid gap-2">
                  <div className="flex items-center justify-between text-white/70">
                    <span>Founding member</span>
                    <span className="font-medium text-white">BRYL</span>
                  </div>
                  <div className="flex items-center justify-between text-white/70">
                    <span>Developer</span>
                    <span className="font-medium text-white">John Cadungog</span>
                  </div>
                </div>
                <div className="h-px bg-white/10" />
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">Award</p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Winner of the annual developer challenge for impactful public sector innovation.
                </p>
              </div>
            </Card>

            <div className="overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-5 text-center text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-[0_20px_60px_rgba(145,92,255,0.24)]">
              I&apos;m part of PH100
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
