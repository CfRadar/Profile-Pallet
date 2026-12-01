import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  MessageSquareQuote,
} from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CountingNumber } from "@/components/animate-ui/primitives/texts/counting-number";
import { PersonaBarChart } from "@/components/detail/PersonaBarChart";
import { PersonaScores } from "@/components/detail/PersonaScores";
import { FactorBreakdown } from "@/components/detail/FactorBreakdown";
import {
  ImprovementTabs,
  PriorityFixesCard,
  StrengthsCard,
} from "@/components/detail/ImprovementTabs";
import { getInitials } from "@/data/profiles";
import { playClick } from "@/lib/sound";
import { cn } from "@/lib/utils";
import {
  PERSONA_META,
  type PersonaKey,
  type ProfileRecord,
} from "@/types/profile";

interface DetailStageProps {
  profile: ProfileRecord;
  prevProfile: ProfileRecord | null;
  nextProfile: ProfileRecord | null;
  onNavigateProfile: (profile: ProfileRecord) => void;
}

const PERSONA_ORDER: PersonaKey[] = [
  "tech_newbie",
  "normal_college_student",
  "new_to_professional_life",
  "veteran_tech_expert",
];

function getRankPillClass(rank: number): string {
  if (rank === 1) {
    return "border-amber-400/50 bg-amber-400/20 text-amber-200";
  }
  if (rank === 2) {
    return "border-slate-300/50 bg-slate-300/20 text-slate-100";
  }
  if (rank === 3) {
    return "border-orange-400/50 bg-orange-400/20 text-orange-200";
  }
  return "border-white/15 bg-white/[0.06] text-zinc-200";
}

export function DetailStage({
  profile,
  prevProfile,
  nextProfile,
  onNavigateProfile,
}: DetailStageProps) {
  const reduceMotion = useReducedMotion();
  const isUnreachable = profile.status === "unreachable";

  return (
    <m.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-3 py-5 pb-[max(3rem,env(safe-area-inset-bottom))] sm:gap-5 sm:px-6 sm:py-8"
    >
      {/* Bento Row 1: Hero Header */}
      <Card className="rounded-2xl border-white/10 bg-white/[0.04] backdrop-blur-md">
        <CardContent className="flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar className="h-16 w-16 shrink-0 border-2 border-primary/40 sm:h-20 sm:w-20">
              {profile.profile_image_url && (
                <AvatarImage src={profile.profile_image_url} alt={profile.name} />
              )}
              <AvatarFallback className="bg-primary/20 text-lg font-bold text-white sm:text-xl">
                {getInitials(profile.name)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className={cn(
                    "font-bold tabular-nums",
                    getRankPillClass(profile.rank),
                  )}
                >
                  Rank #{profile.rank}
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-white/[0.08] text-zinc-200"
                >
                  {profile.year} Year
                </Badge>
                {isUnreachable && (
                  <Badge variant="destructive">Unreachable</Badge>
                )}
              </div>

              <h1 className="truncate text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl">
                {profile.name}
              </h1>

              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:text-sm">
                <span className="font-medium text-zinc-300">{profile.branch}</span>
                <span aria-hidden="true">•</span>
                <span className="tabular-nums">{profile.roll_number}</span>
                <span aria-hidden="true">•</span>
                <span>{profile.vertical}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between gap-4 border-t border-white/10 pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
            <div className="flex items-baseline gap-1 tabular-nums">
              <CountingNumber
                number={profile.final_score}
                fromNumber={0}
                decimalPlaces={1}
                className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              />
              <span className="text-sm font-medium text-muted-foreground">
                /10
              </span>
            </div>

            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-primary/40 bg-primary/15 px-4 text-xs font-semibold text-violet-100 transition-colors hover:bg-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
              >
                <span>Open LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Unreachable Notice */}
      {isUnreachable && (
        <Card className="rounded-2xl border-destructive/40 bg-destructive/10 backdrop-blur-md">
          <CardContent className="flex items-start gap-3 p-4 sm:p-5">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-destructive"
              aria-hidden="true"
            />
            <div className="space-y-1 text-sm leading-relaxed">
              <p className="font-semibold text-red-200">
                Profile Unreachable During Evaluation
              </p>
              <p className="text-red-200/80">
                {profile.unreachable_reason ||
                  "This LinkedIn URL could not be loaded during the evaluation pass, so factor scores are unavailable."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {!isUnreachable && (
        <>
          {/* Bento Row 2: Persona Bar Graph (5 cols) + 4 Persona Score Cards (7 cols) */}
          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PersonaBarChart scores={profile.persona_scores} />
            </div>
            <div className="lg:col-span-7">
              <PersonaScores scores={profile.persona_scores} />
            </div>
          </div>

          {/* Bento Row 3: 8-Factor Breakdown (7 cols) + Impressions, Strengths & Treat (5 cols) */}
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <FactorBreakdown factorScores={profile.factor_scores} />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              {/* Persona Impressions */}
              <Card className="rounded-2xl border-white/10 bg-white/[0.04] backdrop-blur-md">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold tracking-tight text-white">
                    Persona Impressions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs
                    defaultValue="tech_newbie"
                    onValueChange={() => playClick()}
                    className="w-full"
                  >
                    <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1 sm:grid-cols-4 lg:grid-cols-2">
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
                      <TabsContent key={key} value={key} className="mt-3">
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                          {PERSONA_META[key].label}
                        </p>
                        <p className="text-sm leading-relaxed text-zinc-200">
                          “{profile.persona_impressions[key]}”
                        </p>
                      </TabsContent>
                    ))}
                  </Tabs>
                </CardContent>
              </Card>

              <StrengthsCard strengths={profile.strengths} />

              {profile.treat_statement && profile.treat_statement !== "-" && (
                <Card className="rounded-2xl border-white/10 bg-white/[0.04] backdrop-blur-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                      <MessageSquareQuote
                        className="h-4 w-4 text-primary"
                        aria-hidden="true"
                      />
                      <span>Why this profile deserves the treat</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <blockquote className="border-l-2 border-primary/60 pl-3.5 text-sm italic leading-relaxed text-zinc-300">
                      “{profile.treat_statement}”
                    </blockquote>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </>
      )}

      {/* Bento Row 4: Actionable Improvements (7 cols) + Priority Top 5 (5 cols) */}
      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ImprovementTabs improvements={profile.improvements} />
        </div>
        <div className="lg:col-span-5">
          <PriorityFixesCard fixes={profile.improvements.priority_top_5} />
        </div>
      </div>

      <Separator className="my-1 bg-white/10" />

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Adjacent participants"
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevProfile ? (
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              playClick();
              onNavigateProfile(prevProfile);
            }}
            className="min-h-[48px] justify-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-left hover:bg-white/[0.09]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-[11px] text-muted-foreground">
                Previous (#{prevProfile.rank})
              </div>
              <div className="truncate text-sm font-semibold text-zinc-100">
                {prevProfile.name}
              </div>
            </div>
          </Button>
        ) : (
          <div />
        )}

        {nextProfile ? (
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              playClick();
              onNavigateProfile(nextProfile);
            }}
            className="min-h-[48px] justify-end gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-right hover:bg-white/[0.09]"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-muted-foreground">
                Next (#{nextProfile.rank})
              </div>
              <div className="truncate text-sm font-semibold text-zinc-100">
                {nextProfile.name}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Button>
        ) : (
          <div />
        )}
      </nav>
    </m.div>
  );
}
