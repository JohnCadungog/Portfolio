"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";

import type { NavItem } from "@/types/site";
import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/base-path";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/navigation/theme-toggle";

type SiteHeaderProps = {
  name: string;
  title: string;
  items: NavItem[];
  resumeHref: string;
};

export function SiteHeader({
  name,
  title,
  items,
  resumeHref,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(() =>
    typeof window === "undefined" ? "" : window.location.hash,
  );
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash);
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionIds = items
      .filter((item) => item.href.startsWith("/#"))
      .map((item) => item.href.replace("/#", ""))
      .filter(Boolean);

    if (sectionIds.length === 0) {
      return;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        threshold: [0.1, 0.25, 0.5, 0.75],
        rootMargin: "-26% 0px -55% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [items, pathname]);

  const effectiveHash =
    pathname === "/" && typeof window !== "undefined"
      ? window.location.hash || currentHash
      : currentHash;

  const activeId =
    (pathname === "/" && effectiveHash
      ? items.find((item) => item.href === `/${effectiveHash}`)?.id
      : undefined) ??
    (pathname === "/" && activeSection
      ? items.find((item) => item.href === `/#${activeSection}`)?.id
      : undefined) ??
    items.find((item) => !item.href.startsWith("/#") && item.href === pathname)?.id ??
    items.find((item) => item.href === "/" && pathname === "/")?.id ??
    items[0]?.id ??
    "home";

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[0_16px_60px_rgba(3,6,16,0.2)] backdrop-blur-xl">
        <Link
          className="flex min-w-0 items-center gap-3"
          href="/"
          onClick={() => setIsOpen(false)}
        >
          <div className="flex size-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--gradient-accent)] text-sm font-semibold tracking-[0.3em] text-[var(--color-text-primary)]">
            JC
          </div>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-sm font-semibold text-[var(--color-text-primary)]">{name}</p>
            <p className="truncate text-xs text-[var(--color-text-muted)]">{title}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-2 py-1 lg:flex">
          {items.map((item) => {
            const isActive = item.id === activeId;

            return (
              <Link
                key={item.id}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-[var(--color-accent-soft)] text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
                )}
                href={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button asChild size="sm" variant="secondary">
            <a download href={withBasePath(resumeHref)}>
              <Download className="size-4" />
              Download Resume
            </a>
          </Button>
          <Button asChild size="sm">
            <Link href="/#contact">
              Contact Me
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        <Button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="lg:hidden"
          size="icon"
          type="button"
          variant="secondary"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      <div
        className={cn(
          "mx-auto mt-3 w-full max-w-7xl overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_20px_70px_rgba(3,6,16,0.28)] backdrop-blur-xl transition-all duration-300 lg:hidden",
          isOpen
            ? "max-h-[28rem] opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        )}
        id="mobile-navigation"
      >
        <div className="space-y-2 px-4 py-4">
          {items.map((item) => {
            const isActive = item.id === activeId;

            return (
              <Link
                key={item.id}
                className={cn(
                  "flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition-colors",
                  isActive
                    ? "bg-[var(--color-accent-soft)] text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text-primary)]",
                )}
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="size-4" />
              </Link>
            );
          })}

          <div className="grid gap-2 pt-2 sm:grid-cols-2">
            <ThemeToggle />
            <Button asChild variant="secondary">
              <a download href={withBasePath(resumeHref)} onClick={() => setIsOpen(false)}>
                <Download className="size-4" />
                Resume
              </a>
            </Button>
            <Button asChild>
              <Link href="/#contact" onClick={() => setIsOpen(false)}>
                Contact
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
