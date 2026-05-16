import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const cardVariants = cva("rounded-[28px]", {
  variants: {
    tone: {
      default: "surface-card",
      strong: "surface-card-strong",
      subtle:
        "border border-white/8 bg-[rgba(255,255,255,0.03)] backdrop-blur-md",
    },
    padding: {
      none: "p-0",
      sm: "p-5",
      md: "p-6",
      lg: "p-8",
    },
  },
  defaultVariants: {
    tone: "default",
    padding: "md",
  },
});

type CardProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof cardVariants>;

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, tone, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ tone, padding }), className)}
      {...props}
    />
  ),
);

Card.displayName = "Card";

export { Card };
