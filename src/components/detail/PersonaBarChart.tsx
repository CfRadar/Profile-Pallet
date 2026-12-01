import { m, useReducedMotion } from "motion/react";
import { SketchBox } from "@/components/sketch";
import { DoodleBarChart } from "@/components/doodles/icons";
import { PERSONA_META, type PersonaKey } from "@/types/profile";

interface PersonaBarChartProps {
  scores: Record<PersonaKey, number>;
}

const PERSONA_BARS: {
  key: PersonaKey;
  color: string;
}[] = [
  { key: "tech_newbie", color: "var(--persona-newbie)" },
  { key: "normal_college_student", color: "var(--persona-student)" },
  { key: "new_to_professional_life", color: "var(--persona-junior)" },
  { key: "veteran_tech_expert", color: "var(--persona-veteran)" },
];

const GRID_TICKS = [10, 8, 6, 4, 2, 0];

export function PersonaBarChart({ scores }: PersonaBarChartProps) {
  const reduceMotion = useReducedMotion();

  return (
    <SketchBox
      seed="persona-bar-chart"
      edge="cut"
      fill="solid-paper"
      paperColor="var(--paper-card)"
      strokeWidth={1.9}
      className="h-full"
      contentClassName="flex h-full flex-col p-4 sm:p-5"
    >
      <div className="mb-3">
        <h2 className="flex items-center gap-2 font-display text-xl text-[var(--graphite)] sm:text-2xl">
          <DoodleBarChart
            className="h-5 w-5"
            style={{ color: "var(--year-accent)" }}
          />
          <span>Rating by Personality</span>
        </h2>
        <p className="text-sm text-[var(--graphite-soft)]">
          Side-by-side scores out of 10
        </p>
      </div>

      {/* Graph-notebook plot */}
      <div
        role="img"
        aria-label={PERSONA_BARS.map(
          (b) => `${PERSONA_META[b.key].label}: ${scores[b.key].toFixed(1)} out of 10`,
        ).join(", ")}
        className="relative flex h-56 flex-1 items-end gap-3 pl-8 pr-2 pt-6 pb-2 sm:gap-5"
      >
        {/* Y-axis dashed hand-drawn gridlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-2 left-0 right-0 flex flex-col justify-between pt-4"
        >
          {GRID_TICKS.map((tick) => (
            <div key={tick} className="flex items-center gap-2">
              <span className="w-6 text-right text-sm tabular-nums text-[var(--graphite-soft)]">
                {tick}
              </span>
              <div className="h-px flex-1 border-b border-dashed border-[var(--graphite)]/25" />
            </div>
          ))}
        </div>

        {/* Left & bottom sketched axes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-8 top-4 w-[1.8px] bg-[var(--graphite)]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-8 right-1 h-[1.8px] bg-[var(--graphite)]/75"
        />

        {/* Vertical Hatched Bars */}
        {PERSONA_BARS.map((item, idx) => {
          const score = scores[item.key];
          const ratio = Math.max(0.05, Math.min(1, score / 10));
          const patternId = `bar-hatch-${item.key}`;

          return (
            <div
              key={item.key}
              className="relative z-10 flex h-full flex-1 flex-col items-center justify-end"
            >
              <span className="mb-1 text-base font-bold tabular-nums text-[var(--graphite)]">
                {score.toFixed(1)}
              </span>

              <div className="relative flex h-[calc(100%-26px)] w-full max-w-[54px] items-end">
                <m.div
                  initial={{ scaleY: reduceMotion ? ratio : 0 }}
                  animate={{ scaleY: ratio }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 22,
                    delay: reduceMotion ? 0 : idx * 0.08,
                  }}
                  style={{
                    height: "100%",
                    transformOrigin: "bottom center",
                  }}
                  className="w-full"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 160"
                    preserveAspectRatio="none"
                    className="h-full w-full overflow-visible"
                  >
                    <defs>
                      <pattern
                        id={patternId}
                        width="8"
                        height="8"
                        patternUnits="userSpaceOnUse"
                        patternTransform={`rotate(${35 + idx * 15})`}
                      >
                        <line
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="8"
                          stroke={item.color}
                          strokeWidth="3.2"
                          strokeOpacity="0.6"
                        />
                      </pattern>
                    </defs>
                    <rect
                      x="2"
                      y="2"
                      width="44"
                      height="156"
                      rx="2"
                      fill={item.color}
                      fillOpacity="0.18"
                    />
                    <rect
                      x="2"
                      y="2"
                      width="44"
                      height="156"
                      rx="2"
                      fill={`url(#${patternId})`}
                      stroke={item.color}
                      strokeWidth="2.2"
                    />
                  </svg>
                </m.div>
              </div>
            </div>
          );
        })}
      </div>

      {/* X-axis Labels */}
      <div className="mt-2 grid grid-cols-4 gap-2 pl-8 text-center">
        {PERSONA_BARS.map((item) => (
          <div key={item.key} className="flex flex-col items-center gap-1">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm font-medium leading-tight text-[var(--graphite)]">
              {PERSONA_META[item.key].shortLabel}
            </span>
          </div>
        ))}
      </div>
    </SketchBox>
  );
}
