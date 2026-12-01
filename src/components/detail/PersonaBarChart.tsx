import { BarChart3 } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PERSONA_META, type PersonaKey } from "@/types/profile";

interface PersonaBarChartProps {
  scores: Record<PersonaKey, number>;
}

const PERSONA_BARS: {
  key: PersonaKey;
  barClass: string;
  dotClass: string;
}[] = [
  {
    key: "tech_newbie",
    barClass: "from-sky-400 to-cyan-500",
    dotClass: "bg-sky-400",
  },
  {
    key: "normal_college_student",
    barClass: "from-emerald-400 to-teal-500",
    dotClass: "bg-emerald-400",
  },
  {
    key: "new_to_professional_life",
    barClass: "from-violet-400 to-purple-500",
    dotClass: "bg-violet-400",
  },
  {
    key: "veteran_tech_expert",
    barClass: "from-amber-400 to-orange-500",
    dotClass: "bg-amber-400",
  },
];

const GRID_TICKS = [10, 8, 6, 4, 2, 0];

export function PersonaBarChart({ scores }: PersonaBarChartProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Card className="flex h-full flex-col rounded-2xl border-white/10 bg-white/[0.04] backdrop-blur-md">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold text-zinc-100 sm:text-base">
          <BarChart3 className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Rating by Personality</span>
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Side-by-side comparison out of 10 across all four evaluator lenses
        </p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between pt-2">
        <div
          role="img"
          aria-label={PERSONA_BARS.map(
            (b) => `${PERSONA_META[b.key].label}: ${scores[b.key].toFixed(1)} out of 10`,
          ).join(", ")}
          className="relative flex h-56 items-end gap-3 pl-7 pr-1 pt-6 pb-2 sm:gap-5"
        >
          {/* Y-axis gridlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2 left-0 right-0 flex flex-col justify-between pt-4"
          >
            {GRID_TICKS.map((tick) => (
              <div key={tick} className="flex items-center gap-2">
                <span className="w-5 text-right text-[10px] tabular-nums text-muted-foreground/70">
                  {tick}
                </span>
                <div className="h-px flex-1 border-b border-dashed border-white/[0.08]" />
              </div>
            ))}
          </div>

          {/* Vertical Bars */}
          {PERSONA_BARS.map((item, idx) => {
            const score = scores[item.key];
            const ratio = Math.max(0.04, Math.min(1, score / 10));

            return (
              <div
                key={item.key}
                className="relative z-10 flex h-full flex-1 flex-col items-center justify-end"
              >
                <span className="mb-1.5 text-xs font-bold tabular-nums text-white sm:text-sm">
                  {score.toFixed(1)}
                </span>

                <div className="relative flex h-[calc(100%-24px)] w-full max-w-[52px] items-end overflow-hidden rounded-t-xl bg-white/[0.04] p-0.5">
                  <m.div
                    initial={{ scaleY: reduceMotion ? ratio : 0 }}
                    animate={{ scaleY: ratio }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                      delay: reduceMotion ? 0 : idx * 0.07,
                    }}
                    style={{
                      height: "100%",
                      transformOrigin: "bottom center",
                    }}
                    className={`w-full rounded-lg bg-gradient-to-t ${item.barClass}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* X-axis Labels */}
        <div className="mt-2 grid grid-cols-4 gap-2 pl-7 text-center">
          {PERSONA_BARS.map((item) => (
            <div key={item.key} className="flex flex-col items-center gap-1">
              <span className={`h-1.5 w-1.5 rounded-full ${item.dotClass}`} />
              <span className="text-[11px] font-medium leading-tight text-zinc-300">
                {PERSONA_META[item.key].shortLabel}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
