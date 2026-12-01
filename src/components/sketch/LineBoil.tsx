import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LineBoilProps {
  variants: [ReactNode, ReactNode, ReactNode];
  durationMs?: number;
  paused?: boolean;
  className?: string;
}

export function LineBoil({
  variants,
  durationMs = 375, // ~8 fps across 3 frames
  paused = false,
  className,
}: LineBoilProps) {
  return (
    <span className={cn("relative inline-block", className)} aria-hidden="true">
      <span
        className="boil-0 block"
        style={
          paused
            ? { opacity: 1 }
            : {
                animation: `boil-frame-0 ${durationMs}ms steps(1, end) infinite`,
              }
        }
      >
        {variants[0]}
      </span>
      <span
        className="boil-1 absolute inset-0 block"
        style={
          paused
            ? { opacity: 0 }
            : {
                animation: `boil-frame-1 ${durationMs}ms steps(1, end) infinite`,
              }
        }
      >
        {variants[1]}
      </span>
      <span
        className="boil-2 absolute inset-0 block"
        style={
          paused
            ? { opacity: 0 }
            : {
                animation: `boil-frame-2 ${durationMs}ms steps(1, end) infinite`,
              }
        }
      >
        {variants[2]}
      </span>
    </span>
  );
}
