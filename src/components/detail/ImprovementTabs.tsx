import type { CSSProperties } from "react";
import { m } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Highlighter, SketchBox } from "@/components/sketch";
import { DoodleCheck } from "@/components/doodles/icons";
import { DoodleStar } from "@/components/doodles/icons/decorations";
import { playClick } from "@/lib/sound";
import { PERSONA_META, type PersonaKey } from "@/types/profile";

interface ImprovementTabsProps {
  improvements: Record<PersonaKey, string[]> & { priority_top_5: string[] };
}

const PERSONA_TABS: { key: PersonaKey; color: string; textColor: string }[] = [
  { key: "tech_newbie", color: "var(--persona-newbie)", textColor: "var(--text-blue)" },
  { key: "normal_college_student", color: "var(--persona-student)", textColor: "var(--text-pink)" },
  { key: "new_to_professional_life", color: "var(--persona-junior)", textColor: "var(--text-violet)" },
  { key: "veteran_tech_expert", color: "var(--persona-veteran)", textColor: "var(--text-orange)" },
];

export function ImprovementTabs({ improvements }: ImprovementTabsProps) {
  return (
    <SketchBox
      seed="improvements-card"
      edge="cut"
      fill="solid-paper"
      paperColor="var(--paper-card)"
      strokeWidth={1.9}
      className="h-full"
      contentClassName="p-4 sm:p-5"
    >
      <h2 className="mb-3 font-display text-2xl text-[var(--graphite)]">
        Actionable Improvements
      </h2>

      <Tabs
        defaultValue="tech_newbie"
        onValueChange={() => playClick()}
        className="w-full"
      >
        <TabsList className="grid min-h-8 h-auto w-full grid-cols-2 gap-1.5 rounded-[4px] border border-[var(--graphite)]/25 bg-[var(--paper-card-alt)] p-1 sm:grid-cols-4">
          {PERSONA_TABS.map(({ key, color }) => (
            <TabsTrigger
              key={key}
              value={key}
              style={{ "--tab-accent": color } as CSSProperties}
              className="min-h-[44px] h-auto gap-1.5 rounded-[3px] border border-transparent px-2 text-sm font-semibold text-[var(--graphite-soft)] data-active:border-[var(--graphite)]/40 data-active:border-b-[3px] data-active:border-b-[var(--tab-accent)] data-active:bg-[var(--paper-card)] data-active:text-[var(--graphite)]"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span>{PERSONA_META[key].shortLabel}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {PERSONA_TABS.map(({ key, textColor }) => (
          <TabsContent key={key} value={key} className="mt-4">
            <p
              className="mb-3 font-display text-lg"
              style={{ color: textColor }}
            >
              {PERSONA_META[key].label} Notes
            </p>
            <ol className="prose-sketch space-y-3 text-[var(--graphite)]">
              {improvements[key].map((item, idx) => {
                const splitIdx = item.indexOf("\u2014");
                const colonIdx = item.indexOf(":");
                const cut =
                  colonIdx > 0 && colonIdx < 36
                    ? colonIdx
                    : splitIdx > 0 && splitIdx < 36
                      ? splitIdx
                      : -1;
                return (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-display text-lg font-bold tabular-nums text-[var(--graphite-soft)]">
                      {idx + 1}.
                    </span>
                    <span>
                      {cut > 0 ? (
                        <>
                          {idx === 0 ? (
                            <Highlighter color="var(--year-accent-soft)">
                              <strong className="font-bold">{item.slice(0, cut + 1)}</strong>
                            </Highlighter>
                          ) : (
                            <strong className="font-bold text-[var(--graphite)]">
                              {item.slice(0, cut + 1)}
                            </strong>
                          )}{" "}
                          {item.slice(cut + 1).trim()}
                        </>
                      ) : (
                        item
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>
          </TabsContent>
        ))}
      </Tabs>
    </SketchBox>
  );
}

export function PriorityFixesCard({ fixes }: { fixes: string[] }) {
  return (
    <SketchBox
      seed="priority-top-5"
      edge="cut"
      clip
      fill="solid-paper"
      paperColor="#fef6d8"
      strokeWidth={1.9}
      className="h-full"
      contentClassName="p-4 pt-6 sm:p-5 sm:pt-6"
    >
      <h2 className="mb-3 font-display text-2xl text-[var(--graphite)]">
        Top 5 fixes
      </h2>

      <ol className="prose-sketch space-y-3 text-[var(--graphite)]">
        {fixes.map((item, idx) => (
          <m.li
            key={idx}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: idx * 0.08 }}
            className="flex items-start gap-2.5"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.8px] border-[var(--graphite)] bg-[var(--paper-card)] font-display text-sm font-bold tabular-nums text-[var(--graphite)]">
              {idx + 1}
            </span>
            <span className="flex-1">{item}</span>
            <DoodleCheck
              draw
              className="mt-1 h-4 w-4 shrink-0 text-[var(--year-accent)]"
            />
          </m.li>
        ))}
      </ol>
    </SketchBox>
  );
}

export function StrengthsCard({ strengths }: { strengths: string[] }) {
  if (strengths.length === 0) return null;

  return (
    <SketchBox
      seed="strengths-card"
      edge="cut"
      fill="solid-paper"
      paperColor="var(--paper-card)"
      strokeWidth={1.8}
      contentClassName="p-4 sm:p-5"
    >
      <h2 className="mb-2.5 font-display text-xl text-[var(--graphite)]">
        Key Strengths
      </h2>
      <ul className="prose-sketch space-y-2.5 text-[var(--graphite)]">
        {strengths.map((s, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <DoodleStar
              className="mt-1 h-4 w-4 shrink-0"
              style={{ color: "var(--year-accent)" }}
            />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </SketchBox>
  );
}
