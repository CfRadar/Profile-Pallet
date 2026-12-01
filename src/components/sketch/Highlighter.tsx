import type { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface HighlighterProps {
  children: ReactNode;
  color?: string;
  animateIn?: boolean;
  className?: string;
}

export function Highlighter({
  children,
  color = "var(--highlighter)",
  animateIn = true,
  className,
}: HighlighterProps) {
  const reduceMotion = useReducedMotion();

  return (
    <span className={cn("relative inline-block px-1", className)}>
      <m.span
        aria-hidden="true"
        initial={
          animateIn && !reduceMotion ? { scaleX: 0 } : { scaleX: 1 }
        }
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        style={{
          backgroundColor: color,
          transformOrigin: "left center",
          clipPath: "polygon(1% 12%, 99% 4%, 98% 92%, 0% 96%)",
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0.5 top-1 -z-10 opacity-80"
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}
