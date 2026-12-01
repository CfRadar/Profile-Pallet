import { m, useReducedMotion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PERSONA_META, type PersonaKey } from "@/types/profile";

interface PersonaScoresProps {
  scores: Record<PersonaKey, number>;
}

const PERSONA_ORDER: {
  key: PersonaKey;
  dotClass: string;
  barClass: string;
}[] = [
  {
    key: "tech_newbie",
    dotClass: "bg-sky-400",
    barClass: "from-sky-400 to-cyan-500",
  },
  {
    key: "normal_college_student",
    dotClass: "bg-emerald-400",
    barClass: "from-emerald-400 to-teal-500",
  },
  {
    key: "new_to_professional_life",
    dotClass: "bg-violet-400",
    barClass: "from-violet-400 to-purple-500",
  },
  {
    key: "veteran_tech_expert",
    dotClass: "bg-amber-400",
    barClass: "from-amber-400 to-orange-500",
  },
];

export function PersonaScores({ scores }: PersonaScoresProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-2">
      {PERSONA_ORDER.map(({ key, dotClass, barClass }, idx) => {
        const meta = PERSONA_META[key];
        const score = scores[key];
        const pct = Math.max(0, Math.min(1, score / 10));

        return (
          <Card
            key={key}
            className="flex flex-col justify-between rounded-2xl border-white/10 bg-white/[0.04] backdrop-blur-md"
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`} />
                  <span>{meta.label}</span>
                </CardTitle>
                <span className="text-lg font-bold tabular-nums text-white">
                  {score.toFixed(1)}
                  <span className="text-xs font-normal text-muted-foreground">
                    /10
                  </span>
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {meta.description}
              </p>
            </CardHeader>
            <CardContent className="pt-1">
              <div
                role="progressbar"
                aria-valuenow={score}
                aria-valuemin={0}
                aria-valuemax={10}
                aria-label={`${meta.label} score ${score.toFixed(1)} out of 10`}
                className="h-2 w-full overflow-hidden rounded-full bg-white/10"
              >
                <m.div
                  initial={{ scaleX: reduceMotion ? pct : 0 }}
                  animate={{ scaleX: pct }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.55,
                    delay: reduceMotion ? 0 : idx * 0.06,
                    ease: "easeOut",
                  }}
                  style={{ transformOrigin: "left center" }}
                  className={`h-full w-full rounded-full bg-gradient-to-r ${barClass}`}
                />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
