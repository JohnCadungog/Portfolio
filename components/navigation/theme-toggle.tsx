"use client";

import { useEffect, useState } from "react";
import { MoonStar, SunMedium } from "lucide-react";

import { Button } from "@/components/ui/button";

type Theme = "dark" | "light";

const STORAGE_KEY = "jc-portfolio-theme";

function setDocumentTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") {
      return "dark";
    }

    return window.localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
  });

  useEffect(() => {
    setDocumentTheme(theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  function handleToggle() {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    setDocumentTheme(nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  }

  return (
    <Button
      aria-label="Toggle theme"
      className="min-w-[7.5rem]"
      size="sm"
      type="button"
      variant="secondary"
      onClick={handleToggle}
    >
      {theme === "dark" ? (
        <>
          <SunMedium className="size-4" />
          Light
        </>
      ) : (
        <>
          <MoonStar className="size-4" />
          Dark
        </>
      )}
    </Button>
  );
}
