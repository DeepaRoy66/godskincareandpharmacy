import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  action,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        centered && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <Reveal className={cn("max-w-3xl", centered && "mx-auto")}>
        <span className={cn("eyebrow", light && "eyebrow-light")}>{eyebrow}</span>
        <h2
          className={cn(
            "mt-5 font-display text-[clamp(2.35rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.025em]",
            light ? "text-cream" : "text-forest",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p className={cn("mt-5 max-w-2xl text-[0.98rem] leading-relaxed", light ? "text-cream/70" : "text-ink/65", centered && "mx-auto")}>
            {description}
          </p>
        ) : null}
      </Reveal>
      {action ? (
        <Reveal delay={120} className={cn("shrink-0", centered && "mx-auto")}>
          {action}
        </Reveal>
      ) : null}
    </div>
  );
}
