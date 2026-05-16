import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type MailtoOptions = {
  to: string;
  subject: string;
  bodyLines: string[];
};

export function createMailtoHref({
  to,
  subject,
  bodyLines,
}: MailtoOptions) {
  const params = new URLSearchParams();
  params.set("subject", subject);
  params.set("body", bodyLines.join("\n\n"));

  return `mailto:${to}?${params.toString()}`;
}
