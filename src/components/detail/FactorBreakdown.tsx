import { useState } from "react";
import { SketchBox, Scribble } from "@/components/sketch";
import {
  DoodleCheck,
  DoodleChevron,
  DoodleEye,
  DoodleEyeOff,
} from "@/components/doodles/icons";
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

function DrawnCheckbox({ score }: { score: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] border-2 border-[var(--graphite)] bg-[var(--paper-card)]"
    >
      {score >= 7 && (
        <DoodleCheck
          className="h-4 w-4"
          style={{ color: "var(--year-accent)" }}
        />
      )}
      {score >= 4 && score < 7 && (
        <span
          className="h-0.5 w-3.5 rounded-full"
          style={{ backgroundColor: "var(--graphite)" }}
        />
      )}
    </span>
  );
}

export function FactorBreakdown({ factorScores }: FactorBreakdownProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    playClick();
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      aria-labelledby="factor-breakdown-heading"
      style={{ contentVisibility: "auto", containIntrinsicSize: "520px" }}
    >
      <SketchBox
        seed="factor-checklist-page"
        edge="cut"
        fill="solid-paper"
        paperColor="var(--paper-card)"
        strokeWidth={1.9}
        contentClassName="p-4 sm:p-5"
      >
        <h2
          id="factor-breakdown-heading"
          className="mb-3 font-display text-2xl text-[var(--graphite)]"
        >
          8-Factor Checklist
        </h2>

        <div className="flex flex-col divide-y divide-dashed divide-[var(--graphite)]/20">
          {FACTOR_ORDER.map((key, idx) => {
            const item = factorScores[key];
            const meta = FACTOR_META[key];
            const isOpen = Boolean(expanded[key]);
            const isVisible = item.visibility === "visible";

            return (
              <div key={key} className="py-2 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => toggle(key)}
                  aria-expanded={isOpen}
                  className="flex min-h-[52px] w-full flex-col gap-2 rounded-[4px] p-2 text-left transition-colors hover:bg-[var(--year-accent-soft)]/25 focus-visible:outline-none"
                >
                  <div className="flex w-full flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <DrawnCheckbox score={item.average} />
                      <span className="text-base font-semibold text-[var(--graphite)]">
                        {meta.label}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-sm",
                          isVisible
                            ? "text-[var(--graphite-soft)]"
                            : "text-[var(--pencil-red)]",
                        )}
                      >
                        {isVisible ? (
                          <DoodleEye className="h-3.5 w-3.5" />
                        ) : (
                          <DoodleEyeOff className="h-3.5 w-3.5" />
                        )}
                        <span>{isVisible ? "seen" : "hidden"}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold tabular-nums text-[var(--graphite)]">
                        {item.average.toFixed(1)}
                        <span className="text-sm font-normal text-[var(--graphite-soft)]">
                          /10
                        </span>
                      </span>
                      <DoodleChevron
                        className={cn(
                          "h-4 w-4 text-[var(--graphite-soft)] transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                      />
                    </div>
                  </div>

                  <Scribble
                    value={item.average / 10}
                    color="var(--year-accent)"
                    delay={idx * 0.03}
                  />
                </button>

                {isOpen && (
                  <div className="mt-2 ml-6 rounded-[4px] border-l-2 border-dashed border-[var(--graphite)]/40 bg-[var(--paper-card-alt)] px-4 py-3 text-[var(--graphite)] sm:ml-8">
                    <p className="prose-sketch mb-2">{item.evidence}</p>
                    <div className="flex flex-wrap gap-3 font-sans text-sm tabular-nums text-[var(--graphite-soft)]">
                      <span>Newbie: {item.tech_newbie}</span>
                      <span>Student: {item.normal_college_student}</span>
                      <span>Junior Pro: {item.new_to_professional_life}</span>
                      <span>Veteran: {item.veteran_tech_expert}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </SketchBox>
    </section>
  );
}
