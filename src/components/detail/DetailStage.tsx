import type { CSSProperties } from "react";
import { m, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CountingNumber } from "@/components/animate-ui/primitives/texts/counting-number";
import {
  SketchBox,
  SketchLine,
  Stamp,
} from "@/components/sketch";
import {
  DoodleAlert,
  DoodleArrowLeft,
  DoodleArrowRight,
  DoodleExternalLink,
} from "@/components/doodles/icons";
import {
  DoodleBolt,
  DoodleDroplet,
  DoodleFlame,
} from "@/components/doodles/icons/decorations";
import { PersonaBarChart } from "@/components/detail/PersonaBarChart";
import { PersonaScores } from "@/components/detail/PersonaScores";
import { FactorBreakdown } from "@/components/detail/FactorBreakdown";
import {
  ImprovementTabs,
  PriorityFixesCard,
  StrengthsCard,
} from "@/components/detail/ImprovementTabs";
import { getInitials } from "@/data/profiles";
import { useIsMobile } from "@/hooks/useIsMobile";
import { seededTilt } from "@/lib/seed";
import { playClick } from "@/lib/sound";
import {
  PERSONA_META,
  type PersonaKey,
  type ProfileRecord,
  type YearKey,
} from "@/types/profile";

interface DetailStageProps {
  profile: ProfileRecord;
  prevProfile: ProfileRecord | null;
  nextProfile: ProfileRecord | null;
  onNavigateProfile: (profile: ProfileRecord) => void;
}

const PERSONA_TABS: { key: PersonaKey; color: string; textColor: string }[] = [
  { key: "tech_newbie", color: "var(--persona-newbie)", textColor: "var(--text-blue)" },
  { key: "normal_college_student", color: "var(--persona-student)", textColor: "var(--text-pink)" },
  { key: "new_to_professional_life", color: "var(--persona-junior)", textColor: "var(--text-violet)" },
  { key: "veteran_tech_expert", color: "var(--persona-veteran)", textColor: "var(--text-orange)" },
];

const YEAR_ICON: Record<YearKey, typeof DoodleFlame> = {
  "1st": DoodleFlame,
  "2nd": DoodleDroplet,
  "3rd": DoodleBolt,
};

function getRankStampColor(rank: number): string {
  if (rank === 1) return "var(--metal-gold)";
  if (rank === 2) return "var(--metal-silver)";
  if (rank === 3) return "var(--metal-bronze)";
  return "var(--graphite)";
}

export function DetailStage({
  profile,
  prevProfile,
  nextProfile,
  onNavigateProfile,
}: DetailStageProps) {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const isUnreachable = profile.status === "unreachable";
  const YearElement = YEAR_ICON[profile.year];
  const polaroidTilt = isMobile ? 0 : seededTilt(`hero-${profile.id}`, 0.5);

  return (
    <m.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-3 py-5 pb-[max(3rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-8"
    >
      {/* Bento Row 1: Index Card Hero */}
      <SketchBox
        seed={`hero-card-${profile.id}`}
        edge="cut"
        fill="solid-paper"
        paperColor="var(--paper-card)"
        strokeWidth={2}
        contentClassName="relative flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        {isUnreachable && (
          <Stamp
            seed={`unreachable-stamp-${profile.id}`}
            color="var(--pencil-red)"
            tiltDeg={-8}
            className="pointer-events-none absolute right-6 top-4 z-20 text-base sm:text-lg"
          >
            Unreachable
          </Stamp>
        )}

        <div className="flex min-w-0 items-center gap-4">
          {/* Taped Polaroid Avatar */}
          <div style={{ transform: `rotate(${polaroidTilt}deg)` }}>
            <SketchBox
              seed={`detail-avatar-${profile.id}`}
              edge="cut"
              tape="top"
              fill="solid-paper"
              paperColor="var(--paper-card)"
              strokeWidth={1.7}
              className="shrink-0 p-1.5 pb-3"
            >
              <Avatar className="h-14 w-14 rounded-[2px] border border-[var(--graphite)]/70 sm:h-18 sm:w-18">
                {profile.profile_image_url && (
                  <AvatarImage src={profile.profile_image_url} alt={profile.name} />
                )}
                <AvatarFallback className="rounded-[2px] bg-[var(--paper-card-alt)] font-display text-xl font-bold text-[var(--graphite)]">
                  {getInitials(profile.name)}
                </AvatarFallback>
              </Avatar>
            </SketchBox>
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Stamp
                seed={`rank-${profile.rank}`}
                color={getRankStampColor(profile.rank)}
                tiltDeg={-2}
                className="text-sm font-bold tabular-nums"
              >
                Rank #{profile.rank}
              </Stamp>

              <Stamp
                seed={`year-${profile.year}`}
                color="var(--year-accent)"
                tiltDeg={1.5}
                className="gap-1 text-sm"
              >
                <YearElement className="h-3.5 w-3.5" />
                <span>{profile.year} Year</span>
              </Stamp>
            </div>

            <h1 className="truncate font-display text-2xl font-bold tracking-tight text-[var(--graphite)] sm:text-3xl md:text-4xl">
              {profile.name}
            </h1>

            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-[var(--graphite-soft)]">
              <span className="font-semibold text-[var(--graphite)]">
                {profile.branch}
              </span>
              <span aria-hidden="true">.</span>
              <span className="tabular-nums">{profile.roll_number}</span>
              <span aria-hidden="true">.</span>
              <span>{profile.vertical}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-row items-center justify-between gap-4 border-t-[1.5px] border-dashed border-[var(--graphite)]/25 pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
          {/* Score inside hand-drawn circle */}
          <div className="flex h-18 w-22 items-center justify-center rounded-[52%_48%_46%_54%] border-2 border-[var(--year-accent)] bg-[var(--paper-card-alt)] px-3">
            <div className="flex items-baseline gap-0.5 tabular-nums">
              <CountingNumber
                number={profile.final_score}
                fromNumber={0}
                decimalPlaces={1}
                className="text-3xl font-bold tracking-tight text-[var(--graphite)] sm:text-4xl"
              />
              <span className="text-sm font-medium text-[var(--graphite-soft)]">
                /10
              </span>
            </div>
          </div>

          {profile.linkedin_url && (
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick()}
              className="group inline-flex min-h-[44px] flex-col items-center justify-center rounded-[4px] border-[1.6px] border-[var(--graphite)] bg-[var(--paper-card-alt)] px-4 py-1.5 text-base font-semibold text-[var(--graphite)] transition-colors hover:bg-[var(--year-accent-soft)]/50"
            >
              <span className="inline-flex items-center gap-1.5">
                <span>Open LinkedIn</span>
                <DoodleExternalLink className="h-4 w-4" />
              </span>
              <SketchLine
                seed="linkedin-link-ul"
                color="var(--year-accent)"
                strokeWidth={1.6}
                className="h-1.5 w-full opacity-0 transition-opacity group-hover:opacity-100"
              />
            </a>
          )}
        </div>
      </SketchBox>

      {/* Summary Strip directly under Hero */}
      {!isUnreachable && (
        <SketchBox
          seed={`summary-strip-${profile.id}`}
          edge="cut"
          fill="solid-paper"
          paperColor="var(--paper-card)"
          strokeWidth={1.7}
          contentClassName="grid grid-cols-2 gap-3 px-4 py-3 sm:grid-cols-5 sm:gap-4 sm:px-5"
        >
          <div className="col-span-2 flex items-center justify-between border-b border-dashed border-[var(--graphite)]/20 pb-2 sm:col-span-1 sm:flex-col sm:items-start sm:border-b-0 sm:border-r sm:pb-0 sm:pr-3">
            <span className="font-sans text-sm font-medium text-[var(--graphite-soft)]">
              Final Score
            </span>
            <span className="font-sans text-xl font-bold tabular-nums text-[var(--graphite)]">
              {profile.final_score.toFixed(1)}
              <span className="text-sm font-normal text-[var(--graphite-soft)]">/10</span>
            </span>
          </div>
          {PERSONA_TABS.map(({ key, color, textColor }) => (
            <div key={key} className="flex flex-col">
              <span
                className="flex items-center gap-1.5 font-sans text-sm font-medium"
                style={{ color: textColor }}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="truncate">{PERSONA_META[key].shortLabel}</span>
              </span>
              <span className="font-sans text-lg font-bold tabular-nums text-[var(--graphite)]">
                {profile.persona_scores[key].toFixed(1)}
                <span className="text-sm font-normal text-[var(--graphite-soft)]">/10</span>
              </span>
            </div>
          ))}
        </SketchBox>
      )}

      {/* Unreachable Notice */}
      {isUnreachable && (
        <SketchBox
          seed={`unreach-note-${profile.id}`}
          edge="torn"
          tape="top"
          fill="solid-paper"
          paperColor="#fdeceb"
          color="var(--pencil-red)"
          strokeWidth={1.8}
          contentClassName="flex items-start gap-3 p-4 pt-6 sm:p-5 sm:pt-6"
        >
          <DoodleAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--pencil-red)]" />
          <div className="space-y-1 text-base leading-relaxed">
            <p className="font-display text-xl text-[var(--pencil-red)]">
              Profile Unreachable During Evaluation
            </p>
            <p className="text-[var(--graphite)]">
              {profile.unreachable_reason ||
                "This LinkedIn URL could not be loaded during the evaluation pass, so factor scores are unavailable."}
            </p>
          </div>
        </SketchBox>
      )}

      {!isUnreachable && (
        <>
          {/* Bento Row 2: Persona Bar Graph (5 cols) + 4 Sticky Notes (7 cols) */}
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PersonaBarChart scores={profile.persona_scores} />
            </div>
            <div className="lg:col-span-7">
              <PersonaScores scores={profile.persona_scores} />
            </div>
          </div>

          {/* Bento Row 3: 8-Factor Checklist (7 cols) + Impressions, Strengths, Treat (5 cols) */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <FactorBreakdown factorScores={profile.factor_scores} />
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              {/* Persona Impressions as Folder Tabs + Speech Bubble */}
              <SketchBox
                seed="impressions-card"
                edge="cut"
                fill="solid-paper"
                paperColor="var(--paper-card)"
                strokeWidth={1.9}
                contentClassName="p-4 sm:p-5"
              >
                <h2 className="mb-3 font-display text-xl text-[var(--graphite)]">
                  Persona Impressions
                </h2>

                <Tabs
                  defaultValue="tech_newbie"
                  onValueChange={() => playClick()}
                  className="w-full"
                >
                  <TabsList className="grid min-h-8 h-auto w-full grid-cols-2 gap-1.5 rounded-[4px] border border-[var(--graphite)]/25 bg-[var(--paper-card-alt)] p-1">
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
                    <TabsContent key={key} value={key} className="mt-3">
                      <div className="relative rounded-[6px] border-2 border-[var(--graphite)]/75 bg-[var(--paper-card-alt)] p-3.5">
                        <p
                          className="mb-1 font-display text-lg"
                          style={{ color: textColor }}
                        >
                          {PERSONA_META[key].label}
                        </p>
                        <p className="prose-sketch text-[var(--graphite)]">
                          "{profile.persona_impressions[key]}"
                        </p>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </SketchBox>

              <StrengthsCard strengths={profile.strengths} />

              {profile.treat_statement && profile.treat_statement !== "-" && (
                <SketchBox
                  seed={`treat-${profile.id}`}
                  edge="torn"
                  tape="top"
                  fill="solid-paper"
                  paperColor="var(--paper-card-alt)"
                  strokeWidth={1.7}
                  contentClassName="p-4 pt-6 sm:p-5 sm:pt-6"
                >
                  <h2 className="mb-2 font-display text-xl text-[var(--graphite)]">
                    Why this profile deserves the treat
                  </h2>
                  <blockquote className="prose-sketch border-l-2 border-dashed border-[var(--year-accent)] pl-3 italic text-[var(--graphite)]">
                    "{profile.treat_statement}"
                  </blockquote>
                </SketchBox>
              )}
            </div>
          </div>
        </>
      )}

      {/* Bento Row 4: Actionable Improvements (7 cols) + Top 5 Fixes (5 cols) */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ImprovementTabs improvements={profile.improvements} />
        </div>
        <div className="lg:col-span-5">
          <PriorityFixesCard fixes={profile.improvements.priority_top_5} />
        </div>
      </div>

      <SketchLine
        seed="detail-footer-line"
        color="rgba(37, 43, 39, 0.35)"
        strokeWidth={1.5}
        className="my-1 h-2"
      />

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Adjacent participants"
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevProfile ? (
          <button
            type="button"
            onClick={() => {
              playClick();
              onNavigateProfile(prevProfile);
            }}
            className="text-left focus-visible:outline-none"
          >
            <SketchBox
              seed={`prev-${prevProfile.id}`}
              edge="cut"
              fill="solid-paper"
              paperColor="var(--paper-card)"
              strokeWidth={1.7}
              contentClassName="flex min-h-[48px] items-center gap-2.5 px-4 py-2"
            >
              <DoodleArrowLeft className="h-5 w-5 shrink-0 text-[var(--graphite)]" />
              <div className="min-w-0">
                <div className="font-margin text-lg leading-none text-[var(--graphite-soft)]">
                  Previous (#{prevProfile.rank})
                </div>
                <div className="truncate text-base font-semibold text-[var(--graphite)]">
                  {prevProfile.name}
                </div>
              </div>
            </SketchBox>
          </button>
        ) : (
          <div />
        )}

        {nextProfile ? (
          <button
            type="button"
            onClick={() => {
              playClick();
              onNavigateProfile(nextProfile);
            }}
            className="text-right focus-visible:outline-none"
          >
            <SketchBox
              seed={`next-${nextProfile.id}`}
              edge="cut"
              fill="solid-paper"
              paperColor="var(--paper-card)"
              strokeWidth={1.7}
              contentClassName="flex min-h-[48px] items-center justify-end gap-2.5 px-4 py-2"
            >
              <div className="min-w-0">
                <div className="font-margin text-lg leading-none text-[var(--graphite-soft)]">
                  Next (#{nextProfile.rank})
                </div>
                <div className="truncate text-base font-semibold text-[var(--graphite)]">
                  {nextProfile.name}
                </div>
              </div>
              <DoodleArrowRight className="h-5 w-5 shrink-0 text-[var(--graphite)]" />
            </SketchBox>
          </button>
        ) : (
          <div />
        )}
      </nav>
    </m.div>
  );
}
