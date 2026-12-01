import { m } from "motion/react";
import { playClick } from "@/lib/sound";
import { cn } from "@/lib/utils";
import type { YearKey } from "@/types/profile";

interface YearSwitcherProps {
  year: YearKey;
  onChange: (year: YearKey) => void;
}

const YEARS: { key: YearKey; label: string }[] = [
  { key: "1st", label: "1st yr" },
  { key: "2nd", label: "2nd yr" },
  { key: "3rd", label: "3rd yr" },
];

export function YearSwitcher({ year, onChange }: YearSwitcherProps) {
  return (
    <div
      role="tablist"
      aria-label="Select student year"
      className="relative grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
    >
      {YEARS.map((item) => {
        const active = item.key === year;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              playClick();
              onChange(item.key);
            }}
            className={cn(
              "relative z-10 flex min-h-[44px] items-center justify-center rounded-lg px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active ? "text-white" : "text-muted-foreground hover:text-zinc-200",
            )}
          >
            {active && (
              <m.span
                layoutId="year-switcher-pill"
                transition={{ type: "spring", stiffness: 450, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-lg bg-primary/85 shadow-sm"
              />
            )}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
