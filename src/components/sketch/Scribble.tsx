import { m, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface ScribbleProps {
  value: number; // 0 to 1
  color?: string;
  delay?: number;
  className?: string;
  label?: string;
}

export function Scribble({
  value,
  color = "var(--year-accent)",
  delay = 0,
  className,
  label,
}: ScribbleProps) {
  const reduceMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(1, value));

  return (
    <div
      role={label ? "progressbar" : undefined}
      aria-valuenow={label ? Math.round(clamped * 100) : undefined}
      aria-valuemin={label ? 0 : undefined}
      aria-valuemax={label ? 100 : undefined}
      aria-label={label}
      className={cn(
        "relative h-3.5 w-full overflow-hidden rounded-[4px] border-[1.5px] border-[var(--graphite)] bg-[var(--paper-card)]",
        className,
      )}
    >
      <m.div
        initial={{ scaleX: reduceMotion ? clamped : 0 }}
        animate={{ scaleX: clamped }}
        transition={{
          duration: reduceMotion ? 0 : 0.45,
          delay: reduceMotion ? 0 : delay,
          ease: "easeOut",
        }}
        style={{ transformOrigin: "left center" }}
        className="h-full w-full overflow-hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 240 16"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M2,13 L10,3 L16,13 L24,3 L30,13 L38,3 L44,13 L52,3 L58,13 L66,3 L72,13 L80,3 L86,13 L94,3 L100,13 L108,3 L114,13 L122,3 L128,13 L136,3 L142,13 L150,3 L156,13 L164,3 L170,13 L178,3 L184,13 L192,3 L198,13 L206,3 L212,13 L220,3 L226,13 L234,3 L238,13"
            fill="none"
            stroke={color}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </m.div>
    </div>
  );
}
