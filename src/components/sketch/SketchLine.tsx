import { useMemo } from "react";
import { m, useReducedMotion } from "motion/react";
import { getSketchLinePaths } from "@/lib/sketchCache";
import { cn } from "@/lib/utils";

interface SketchLineProps {
  seed?: string | number;
  variant?: "straight" | "squiggle";
  color?: string;
  strokeWidth?: number;
  drawIn?: boolean;
  className?: string;
}

export function SketchLine({
  seed = "line",
  variant = "straight",
  color = "var(--graphite)",
  strokeWidth = 2,
  drawIn = false,
  className,
}: SketchLineProps) {
  const reduceMotion = useReducedMotion();

  const paths = useMemo(() => {
    if (variant === "squiggle") {
      return [
        "M2,7 Q16,2 30,7 T58,7 T86,7 T114,7 T142,7 T170,7 T198,7",
      ];
    }
    return getSketchLinePaths(seed, 2, 6, 198, 6, 1.5);
  }, [seed, variant]);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block h-3 w-full overflow-visible", className)}
    >
      {paths.map((d, i) =>
        drawIn && !reduceMotion ? (
          <m.path
            key={i}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        ) : (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        ),
      )}
    </svg>
  );
}
