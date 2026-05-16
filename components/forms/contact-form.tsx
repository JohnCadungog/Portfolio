"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

import { createMailtoHref } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ContactFormProps = {
  email: string;
};

export function ContactForm({ email }: ContactFormProps) {
  const [statusMessage, setStatusMessage] = useState(
    "Share a short brief and the form will open a pre-filled email draft.",
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const mailtoHref = createMailtoHref({
      to: email,
      subject: `Portfolio inquiry from ${name || "a potential collaborator"}`,
      bodyLines: [
        "Hi John,",
        `Name: ${name || "Not provided"}`,
        `Company / Project: ${company || "Not provided"}`,
        `Email: ${senderEmail || "Not provided"}`,
        "Message:",
        message || "No message provided.",
      ],
    });

    setStatusMessage(
      "Your email draft is ready. If it did not open automatically, you can also contact John directly from the links beside the form.",
    );

    window.location.href = mailtoHref;
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm text-[var(--color-text-secondary)]" htmlFor="name">
            Name
          </label>
          <Input id="name" name="name" placeholder="Your name" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-[var(--color-text-secondary)]" htmlFor="email">
            Email
          </label>
          <Input
            id="email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-[var(--color-text-secondary)]" htmlFor="company">
          Company / Project
        </label>
        <Input id="company" name="company" placeholder="Tell John what you're working on" />
      </div>

      <div className="space-y-2">
        <label className="text-sm text-[var(--color-text-secondary)]" htmlFor="message">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Share a quick brief, opportunity, or collaboration idea."
          required
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button className="min-w-[13rem]" type="submit">
          <Send className="size-4" />
          Launch Email Draft
        </Button>
        <p className="flex items-start gap-2 text-sm leading-6 text-[var(--color-text-muted)] sm:max-w-xs">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--color-accent)]" />
          {statusMessage}
        </p>
      </div>
    </form>
  );
}
