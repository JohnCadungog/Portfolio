import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";

import "./globals.css";

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const displayFont = Sora({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "John Cadungog | Software Engineer & UI/UX Designer",
  description:
    "Premium personal portfolio for John Cadungog, showcasing software engineering, UI/UX design, frontend craft, backend development, and selected projects.",
  keywords: [
    "John Cadungog",
    "Software Engineer",
    "UI UX Designer",
    "Portfolio",
    "Frontend Developer",
    "Backend Developer",
    "React",
    "Next.js",
  ],
  openGraph: {
    title: "John Cadungog | Software Engineer & UI/UX Designer",
    description:
      "A dark, polished portfolio presenting John Cadungog as a software engineer and UI/UX designer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${bodyFont.variable} ${displayFont.variable}`}
      data-theme="dark"
      lang="en"
      suppressHydrationWarning
    >
      <body className="font-[var(--font-body)] antialiased">{children}</body>
    </html>
  );
}
