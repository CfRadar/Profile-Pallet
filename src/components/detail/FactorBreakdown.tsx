import { useState } from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  FACTOR_META,
  type FactorKey,
  type FactorScore,
} from "@/types/profile";
import { playClick } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface FactorBreakdownProps {
  factorScores: Record<FactorKey, FactorScore>;
}

const FACTOR_ORDER: FactorKey[] = [
  "profile_picture",
  "banner_image",
  "headline_about_and_posts",
  "featured_section",
  "education_section",
  "experience_and_projects",
  "linkedin_activeness",
  "skills_section",
];

export function FactorBreakdown({ factorScores }: FactorBreakdownProps) {
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    playClick();
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      aria-labelledby="factor-breakdown-heading"
      style={{ contentVisibility: "auto", containIntrinsicSize: "480px" }}
      className="space-y-3"
    >
      <h2
        id="factor-breakdown-heading"
        className="text-base font-semibold tracking-tight text-white sm:text-lg"
      >
        8-Factor Breakdown
      </h2>

      <div className="grid grid-cols-1 gap-2.5">
        {FACTOR_ORDER.map((key, idx) => {
          const item = factorScores[key];
          const meta = FACTOR_META[key];
          const isOpen = Boolean(expanded[key]);
          const isVisible = item.visibility === "visible";
          const pct = Math.max(0, Math.min(1, item.average / 10));

          return (
            <Card
              key={key}
              className="rounded-2xl border-white/10 bg-white/[0.04] backdrop-blur-md"
            >
              <CardContent className="p-0">
                <button
                  type="button"
                  onClick={() => toggle(key)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full flex-col gap-2.5 p-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
                >
                  <div className="flex w-full flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-zinc-100">
                        {meta.label}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "gap-1 text-[10px] font-medium",
                          isVisible
                            ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                            : "border-amber-400/30 bg-amber-400/10 text-amber-200",
                        )}
                      >
                        {isVisible ? (
                          <Eye className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <EyeOff className="h-3 w-3" aria-hidden="true" />
                        )}
                        {isVisible ? "Visible" : "Not visible"}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-bold tabular-nums text-white">
                        {item.average.toFixed(1)}
                        <span className="text-xs font-normal text-muted-foreground">
                          /10
                        </span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-muted-foreground transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <m.div
                      initial={{ scaleX: reduceMotion ? pct : 0 }}
                      animate={{ scaleX: pct }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.5,
                        delay: reduceMotion ? 0 : idx * 0.04,
                        ease: "easeOut",
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-indigo-400 to-violet-400"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    <p className="mb-2 text-zinc-200">{item.evidence}</p>
                    <div className="flex flex-wrap gap-2 text-[11px] tabular-nums text-muted-foreground">
                      <span>Newbie: {item.tech_newbie}</span>
                      <span>•</span>
                      <span>Student: {item.normal_college_student}</span>
                      <span>•</span>
                      <span>Junior Pro: {item.new_to_professional_life}</span>
                      <span>•</span>
                      <span>Veteran: {item.veteran_tech_expert}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
