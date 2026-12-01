import { m, useReducedMotion } from "motion/react";
import { SketchCircle } from "@/components/sketch";
import {
  DoodleBolt,
  DoodleDroplet,
  DoodleFlame,
} from "@/components/doodles/icons/decorations";
import { playClick } from "@/lib/sound";
import { cn } from "@/lib/utils";
import type { YearKey } from "@/types/profile";

interface YearSwitcherProps {
  year: YearKey;
  onChange: (year: YearKey) => void;
}

const YEARS: {
  key: YearKey;
  label: string;
  Icon: typeof DoodleFlame;
}[] = [
  { key: "1st", label: "1st yr", Icon: DoodleFlame },
  { key: "2nd", label: "2nd yr", Icon: DoodleDroplet },
  { key: "3rd", label: "3rd yr", Icon: DoodleBolt },
];

export function YearSwitcher({ year, onChange }: YearSwitcherProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      aria-label="Select student year"
      className="relative grid grid-cols-3 gap-1.5 border-b-[1.5px] border-dashed border-[var(--graphite)]/25 pb-2"
    >
      {YEARS.map(({ key, label, Icon }) => {
        const active = key === year;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              playClick();
              onChange(key);
            }}
            className={cn(
              "relative z-10 flex min-h-[44px] items-center justify-center gap-1 rounded-[4px] px-1.5 text-base font-medium transition-colors",
              active
                ? "text-[var(--graphite)] font-semibold"
                : "text-[var(--graphite-soft)] hover:text-[var(--graphite)]",
            )}
          >
            {active && (
              <m.span
                layoutId="year-tab-circle"
                transition={
                  reduceMotion
                    ? { duration: 0.1 }
                    : { type: "spring", stiffness: 380, damping: 28 }
                }
                className="pointer-events-none absolute inset-0"
              >
                <SketchCircle
                  seed={`year-${key}`}
                  color="var(--year-accent)"
                  strokeWidth={2.2}
                />
              </m.span>
            )}
            <m.span
              key={active ? `${key}-active` : key}
              animate={
                active && !reduceMotion
                  ? { rotate: [0, -10, 10, -4, 0] }
                  : undefined
              }
              transition={{ duration: 0.35 }}
              className="inline-flex"
              style={{ color: active ? "var(--year-accent)" : "currentColor" }}
            >
              <Icon className="h-4 w-4" />
            </m.span>
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
