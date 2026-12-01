import { SketchBox, Scribble } from "@/components/sketch";
import { useIsMobile } from "@/hooks/useIsMobile";
import { PERSONA_META, type PersonaKey } from "@/types/profile";

interface PersonaScoresProps {
  scores: Record<PersonaKey, number>;
}

const STICKY_NOTES: {
  key: PersonaKey;
  color: string;
  noteBg: string;
  tiltDeg: number;
}[] = [
  {
    key: "tech_newbie",
    color: "var(--persona-newbie)",
    noteBg: "var(--persona-newbie-note)",
    tiltDeg: -0.5,
  },
  {
    key: "normal_college_student",
    color: "var(--persona-student)",
    noteBg: "var(--persona-student-note)",
    tiltDeg: 0.5,
  },
  {
    key: "new_to_professional_life",
    color: "var(--persona-junior)",
    noteBg: "var(--persona-junior-note)",
    tiltDeg: 0.4,
  },
  {
    key: "veteran_tech_expert",
    color: "var(--persona-veteran)",
    noteBg: "var(--persona-veteran-note)",
    tiltDeg: -0.4,
  },
];

export function PersonaScores({ scores }: PersonaScoresProps) {
  const isMobile = useIsMobile();

  return (
    <div className="grid h-full grid-cols-1 gap-3.5 sm:grid-cols-2">
      {STICKY_NOTES.map(({ key, color, noteBg, tiltDeg }, idx) => {
        const meta = PERSONA_META[key];
        const score = scores[key];

        return (
          <div
            key={key}
            style={{
              transform: isMobile ? "none" : `rotate(${tiltDeg}deg)`,
            }}
            className="h-full transition-transform duration-200 hover:rotate-0"
          >
            <SketchBox
              seed={`sticky-${key}`}
              edge="cut"
              tape="top"
              fill="solid-paper"
              paperColor={noteBg}
              color={color}
              strokeWidth={1.7}
              className="h-full"
              contentClassName="flex h-full flex-col justify-between p-4 pt-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg text-[var(--graphite)]">
                    {meta.label}
                  </h3>
                  <span className="text-xl font-bold tabular-nums text-[var(--graphite)]">
                    {score.toFixed(1)}
                    <span className="text-sm font-normal text-[var(--graphite-soft)]">
                      /10
                    </span>
                  </span>
                </div>
                <p className="mt-1 font-sans text-[15px] leading-[1.55] text-[var(--graphite-soft)]">
                  {meta.description}
                </p>
              </div>

              <div className="mt-3">
                <Scribble
                  value={score / 10}
                  color={color}
                  delay={idx * 0.06}
                  label={`${meta.label} score ${score.toFixed(1)} out of 10`}
                />
              </div>
            </SketchBox>
          </div>
        );
      })}
    </div>
  );
}
