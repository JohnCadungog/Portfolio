"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, SendHorizonal, X } from "lucide-react";

import type { SiteContent } from "@/types/site";
import { getAssistantResponse } from "@/lib/assistant";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AssistantMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

type FloatingAssistantProps = {
  content: SiteContent;
};

export function FloatingAssistant({ content }: FloatingAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: "assistant-intro",
      role: "assistant",
      content: "Ask me about John's stack, projects, experience, UI/UX, or contact.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!scrollRef.current) {
      return;
    }

    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isOpen]);

  function askQuestion(question: string) {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) {
      return;
    }

    const assistantResponse = getAssistantResponse(trimmedQuestion, content);

    setMessages((current) => [
      ...current,
      {
        id: `user-${current.length + 1}`,
        role: "user",
        content: trimmedQuestion,
      },
      {
        id: `assistant-${current.length + 2}`,
        role: "assistant",
        content: assistantResponse,
      },
    ]);
    setInput("");
    setIsOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    askQuestion(input);
  }

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="pointer-events-auto w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] p-3 shadow-[0_16px_42px_rgba(2,5,14,0.28)]"
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between gap-3 px-1 pb-3">
              <div>
                <p className="text-sm font-semibold text-[var(--color-text-primary)]">John Cadungog</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Chat with John</p>
                <p className="text-xs text-emerald-500">Online</p>
              </div>
              <button
                aria-label="Close chat assistant"
                className="rounded-full p-1 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
                type="button"
                onClick={() => setIsOpen(false)}
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="rounded-xl bg-[var(--color-surface-soft)] px-3 py-2 text-sm leading-6 text-[var(--color-text-secondary)]">
              Hi there! Thanks for visiting my website. Feel free to ask me anything about programming, web development, or my experiences in tech.
            </div>

            <div className="mt-3 max-h-[17rem] space-y-2 overflow-y-auto px-1 pb-3" ref={scrollRef}>
              {messages.map((message) => (
                <div
                    className={
                      message.role === "assistant"
                      ? "mr-6 rounded-xl bg-[var(--color-surface-soft)] px-3 py-2 text-sm leading-6 text-[var(--color-text-secondary)]"
                      : "ml-6 rounded-xl bg-[var(--color-accent-soft)] px-3 py-2 text-sm leading-6 text-[var(--color-text-primary)]"
                  }
                  key={message.id}
                >
                  {message.content}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="flex gap-2">
                <Input
                  aria-label="Ask the floating assistant"
                  className="h-10 flex-1"
                  maxLength={1000}
                  placeholder="Type a message..."
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                />
                <Button className="h-10 px-3" type="submit">
                  <SendHorizonal className="size-4" />
                </Button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[0.68rem] text-[var(--color-text-muted)]">
                <p>Ask me about programming, web dev, or tech!</p>
                <p>{input.length}/1000</p>
              </div>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        className="pointer-events-auto inline-flex items-center gap-2 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--color-text-primary)] shadow-[0_10px_28px_rgba(2,4,12,0.24)] transition-colors hover:border-[var(--color-accent)]"
        type="button"
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen((current) => !current)}
      >
        <MessageCircle className="size-5" />
        Chat with John
      </motion.button>
    </div>
  );
}
