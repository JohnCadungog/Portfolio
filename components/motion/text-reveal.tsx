"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type TextRevealProps = {
  lines: string[];
  className?: string;
};

export function TextReveal({ lines, className }: TextRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("space-y-2", className)}>
      {lines.map((line, index) => (
        <div className="overflow-hidden" key={line}>
          <motion.span
            className="block"
            initial={
              reduceMotion ? { opacity: 1 } : { opacity: 0, y: "100%" }
            }
            whileInView={
              reduceMotion ? { opacity: 1 } : { opacity: 1, y: "0%" }
            }
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.09,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </div>
      ))}
    </div>
  );
}
