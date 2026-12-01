import type { ReactNode } from "react";
import { seededTilt } from "@/lib/seed";
import { cn } from "@/lib/utils";

interface StampProps {
  children: ReactNode;
  seed?: string | number;
  color?: string;
  tiltDeg?: number;
  className?: string;
}

export function Stamp({
  children,
  seed = "stamp",
  color = "var(--graphite)",
  tiltDeg,
  className,
}: StampProps) {
  const angle = tiltDeg ?? seededTilt(seed, 3.5);

  return (
    <span
      style={{
        borderColor: color,
        color,
        transform: `rotate(${angle}deg)`,
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-[4px] border-2 border-dashed px-2.5 py-0.5 font-display text-sm tracking-wide uppercase select-none",
        className,
      )}
    >
      {children}
    </span>
  );
}
