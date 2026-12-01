import { ListChecks, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { playClick } from "@/lib/sound";
import { PERSONA_META, type PersonaKey } from "@/types/profile";

interface ImprovementTabsProps {
  improvements: Record<PersonaKey, string[]> & { priority_top_5: string[] };
}

const PERSONA_ORDER: PersonaKey[] = [
  "tech_newbie",
  "normal_college_student",
  "new_to_professional_life",
  "veteran_tech_expert",
];

export function ImprovementTabs({ improvements }: ImprovementTabsProps) {
  return (
    <Card className="h-full rounded-2xl border-white/10 bg-white/[0.04] backdrop-blur-md">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold tracking-tight text-white">
          Actionable Improvements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs
          defaultValue="tech_newbie"
          onValueChange={() => playClick()}
          className="w-full"
        >
          <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1 sm:grid-cols-4">
            {PERSONA_ORDER.map((key) => (
              <TabsTrigger
                key={key}
                value={key}
                className="min-h-[44px] h-auto rounded-lg px-2 text-xs font-medium data-active:bg-primary data-active:text-primary-foreground"
              >
                {PERSONA_META[key].shortLabel}
              </TabsTrigger>
            ))}
          </TabsList>

          {PERSONA_ORDER.map((key) => (
            <TabsContent key={key} value={key} className="mt-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                {PERSONA_META[key].label} Feedback
              </p>
              <ul className="space-y-3 text-sm leading-relaxed text-zinc-200">
                {improvements[key].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}

export function PriorityFixesCard({ fixes }: { fixes: string[] }) {
  return (
    <Card className="h-full rounded-2xl border-primary/35 bg-primary/10 backdrop-blur-md">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-semibold text-violet-200">
          <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Priority Top 5 Fixes</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="space-y-3 text-sm leading-relaxed text-zinc-100">
          {fixes.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/30 text-xs font-bold tabular-nums text-violet-100">
                {idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}

export function StrengthsCard({ strengths }: { strengths: string[] }) {
  if (strengths.length === 0) return null;

  return (
    <Card className="rounded-2xl border-white/10 bg-white/[0.04] backdrop-blur-md">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base font-semibold text-emerald-300">
          <ListChecks className="h-4 w-4" aria-hidden="true" />
          <span>Key Strengths</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-200">
          {strengths.map((s, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
