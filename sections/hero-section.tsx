"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";

import type { HeroIdentity, SiteContent } from "@/types/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type HeroSectionProps = {
  profile: SiteContent["profile"];
  hero: SiteContent["hero"];
};

type IconBubble = {
  src: string;
  alt: string;
  x: number;
  y: number;
  delay: number;
  size?: number;
};

const softwareIcons: IconBubble[] = [
  { src: "/icons/software/java-icon.svg", alt: "Java", x: -148, y: -120, delay: 0.02 },
  { src: "/icons/software/spring-boot-logo.png", alt: "Spring Boot", x: -188, y: -16, delay: 0.08 },
  { src: "/icons/software/mysql.svg", alt: "MySQL", x: -136, y: 92, delay: 0.14 },
  { src: "/icons/software/rest api.svg", alt: "REST API", x: -38, y: 146, delay: 0.18, size: 50 },
  { src: "/icons/software/react.svg", alt: "React", x: 68, y: 144, delay: 0.22 },
  { src: "/icons/software/javascript.svg", alt: "JavaScript", x: 146, y: 82, delay: 0.26 },
  { src: "/icons/software/html.svg", alt: "HTML", x: 190, y: -8, delay: 0.3 },
  { src: "/icons/software/c#.svg", alt: "C sharp", x: 154, y: -110, delay: 0.34 },
];

const uiuxIcons: IconBubble[] = [
  { src: "/icons/uiux/figma.svg", alt: "Figma", x: -150, y: -106, delay: 0.03, size: 52 },
  { src: "/icons/uiux/photoshop.svg", alt: "Photoshop", x: -178, y: 2, delay: 0.1, size: 48 },
  { src: "/icons/uiux/canva.svg", alt: "Canva", x: -118, y: 106, delay: 0.16, size: 48 },
  { src: "/icons/uiux/figma.svg", alt: "Figma", x: -18, y: 152, delay: 0.22, size: 44 },
  { src: "/icons/uiux/photoshop.svg", alt: "Photoshop", x: 92, y: 146, delay: 0.28, size: 44 },
  { src: "/icons/uiux/canva.svg", alt: "Canva", x: 174, y: 74, delay: 0.34, size: 46 },
  { src: "/icons/uiux/figma.svg", alt: "Figma", x: 192, y: -26, delay: 0.4, size: 44 },
  { src: "/icons/uiux/photoshop.svg", alt: "Photoshop", x: 142, y: -122, delay: 0.46, size: 44 },
];

function getRoleIcons(identityId: HeroIdentity["id"]) {
  return identityId === "engineer" ? softwareIcons : uiuxIcons;
}

export function HeroSection({ profile, hero }: HeroSectionProps) {
  const [activeIdentity, setActiveIdentity] = useState<HeroIdentity["id"]>("engineer");
  const currentIdentity =
    hero.identities.find((identity) => identity.id === activeIdentity) ??
    hero.identities[0];
  const roleIcons = getRoleIcons(currentIdentity.id);

  return (
    <section className="relative overflow-hidden px-4 pt-28 sm:px-6 sm:pt-32 lg:px-8" id="home">
      <div className="absolute inset-0">
        <div className="mesh-overlay" />
        <div className="absolute inset-0 opacity-50 grid-backdrop" />
      </div>

      <div className="relative mx-auto max-w-7xl pb-20 pt-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <h1 className="font-[var(--font-display)] text-[clamp(3.2rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-[var(--color-text-primary)]">
              John Cadungog
            </h1>
            <p className="mt-4 text-2xl font-medium tracking-[-0.03em] text-[var(--color-text-secondary)]">
              {currentIdentity.title}
            </p>

            <div className="mt-8 inline-flex flex-wrap rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-soft)] p-1.5">
              {hero.identities.map((identity) => (
                <motion.button
                  animate={
                    activeIdentity === identity.id
                      ? { scale: 1 }
                      : {
                          x: [0, -0.7, 0.7, -0.5, 0.5, 0],
                          boxShadow: [
                            "0 0 0 0 rgba(94,194,255,0.08)",
                            "0 0 0 8px rgba(94,194,255,0.03)",
                            "0 0 0 0 rgba(94,194,255,0.08)",
                          ],
                        }
                  }
                  aria-pressed={activeIdentity === identity.id}
                  className={cn(
                    "rounded-full px-5 py-3 text-sm transition-colors",
                    activeIdentity === identity.id
                      ? "bg-[var(--color-accent-soft)] text-[var(--color-text-primary)]"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
                  )}
                  key={identity.id}
                  transition={
                    activeIdentity === identity.id
                      ? { duration: 0.15 }
                      : { duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
                  }
                  type="button"
                  onClick={() => setActiveIdentity(identity.id)}
                >
                  {identity.label}
                </motion.button>
              ))}
            </div>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--color-text-secondary)]">
              {currentIdentity.summary}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={currentIdentity.primaryCtaHref}>
                  {currentIdentity.primaryCtaLabel}
                  <ArrowDownRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a download href={profile.resumeHref}>
                  <Download className="size-4" />
                  Download Resume
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={currentIdentity.secondaryCtaHref}>
                  {currentIdentity.secondaryCtaLabel}
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="relative mx-auto w-full max-w-md"
                exit={{ opacity: 0, y: 14 }}
                initial={{ opacity: 0, y: 16 }}
                key={currentIdentity.id}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative mx-auto h-[34rem] w-full max-w-[24rem] sm:h-[37rem] sm:max-w-[26rem]">
                  <div className="pointer-events-none absolute inset-x-8 top-16 z-0 h-56 rounded-full bg-[radial-gradient(circle,var(--color-accent-soft),transparent_70%)] blur-2xl" />

                  <div className="pointer-events-none absolute inset-0 z-0">
                    {roleIcons.map((icon) => (
                      <motion.div
                        animate={{
                          x: [icon.x, icon.x, icon.x],
                          y: [icon.y, icon.y - 9, icon.y],
                          opacity: [0.98, 0.72, 0.98],
                        }}
                        className="absolute left-1/2 top-1/2 grid place-items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-2 shadow-[0_12px_26px_rgba(7,12,24,0.2)]"
                        initial={{ x: 0, y: 20, opacity: 0, scale: 0.45 }}
                        key={`${currentIdentity.id}-${icon.alt}-${icon.x}-${icon.y}`}
                        transition={{
                          x: { duration: 0.52, delay: icon.delay, ease: [0.22, 1, 0.36, 1] },
                          y: {
                            duration: 4.4,
                            delay: icon.delay + 0.52,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                          },
                          opacity: {
                            duration: 4.4,
                            delay: icon.delay + 0.52,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                          },
                          scale: { duration: 0.52, delay: icon.delay, ease: [0.22, 1, 0.36, 1] },
                        }}
                      >
                        <Image
                          alt={icon.alt}
                          className="object-contain"
                          height={icon.size ?? 30}
                          src={icon.src}
                          width={icon.size ?? 30}
                        />
                      </motion.div>
                    ))}
                  </div>

                  <div className="relative z-10 mx-auto h-full w-full max-w-[22rem] overflow-hidden">
                    <Image
                      alt="John Cadungog portrait"
                      className="object-contain object-bottom drop-shadow-[0_30px_80px_rgba(3,6,18,0.55)]"
                      fill
                      priority
                      sizes="(min-width: 1024px) 36vw, 86vw"
                      src={profile.heroImageSrc}
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
