import { useMemo } from "react";
import { m, useReducedMotion } from "motion/react";
import { getSketchEllipsePaths } from "@/lib/sketchCache";
import { cn } from "@/lib/utils";

interface SketchCircleProps {
  seed?: string | number;
  color?: string;
  strokeWidth?: number;
  drawIn?: boolean;
  className?: string;
}

export function SketchCircle({
  seed = "circle",
  color = "var(--year-accent)",
  strokeWidth = 2.2,
  drawIn = true,
  className,
}: SketchCircleProps) {
  const reduceMotion = useReducedMotion();

  const paths = useMemo(
    () => getSketchEllipsePaths(seed, 50, 22, 92, 36, 1.8),
    [seed],
  );

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 44"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full overflow-visible",
        className,
      )}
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
            transition={{ duration: 0.32, ease: "easeOut" }}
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
