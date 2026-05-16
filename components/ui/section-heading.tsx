import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span
        className={cn(
          "section-kicker",
          align === "center" && "justify-center before:bg-[linear-gradient(90deg,transparent,rgba(94,194,255,0.75),transparent)]",
        )}
      >
        {eyebrow}
      </span>
      <h2 className="section-title text-balance">{title}</h2>
      <p className="section-copy mt-5 text-balance">{description}</p>
    </div>
  );
}
