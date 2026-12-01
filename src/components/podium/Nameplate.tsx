import { CountingNumber } from "@/components/animate-ui/primitives/texts/counting-number";
import { Tape } from "@/components/sketch";
import { PEDESTAL_RANK_CONFIG } from "@/components/effects/effectConfig";
import { cn } from "@/lib/utils";
import type { ProfileRecord } from "@/types/profile";

interface NameplateProps {
  profile: ProfileRecord;
  rank: 1 | 2 | 3;
}

export function Nameplate({ profile, rank }: NameplateProps) {
  const cfg = PEDESTAL_RANK_CONFIG[rank];

  return (
    <div className="relative z-40 -mt-5 w-full max-w-[205px] px-1 sm:max-w-[225px]">
      <div className="relative rounded-[4px] border-2 border-[var(--graphite)] bg-[var(--paper-card)] px-2.5 py-2.5 pt-3.5 text-center shadow-[3px_3px_0_rgba(23,28,25,0.22)] sm:px-3.5 sm:py-3 sm:pt-4">
        <Tape
          seed={`nameplate-tape-${profile.id}`}
          variant="top"
          className="-top-2.5"
        />

        {/* Rank header in Caveat Brush >= 32px with metallic accent */}
        <div className="flex items-center justify-center gap-2">
          <span
            className="font-display text-[32px] font-bold leading-none tracking-tight text-[var(--graphite)] sm:text-[36px]"
          >
            {cfg.label}
          </span>
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded-full border-2 border-[var(--graphite)]"
            style={{ backgroundColor: cfg.metalColor }}
          />
        </div>

        {/* Participant Name (Patrick Hand 18px desktop, 15px+ mobile, max 2 lines) */}
        <p
          className={cn(
            "mt-1 line-clamp-2 font-ui text-[15px] font-bold leading-snug text-[var(--graphite)] sm:text-[18px]",
          )}
        >
          {profile.name}
        </p>

        {/* Branch (14px Atkinson Hyperlegible, hidden on <640px) */}
        <p className="mt-0.5 hidden truncate font-sans text-[14px] text-[var(--graphite-soft)] sm:block">
          {profile.branch}
        </p>

        {/* Score Stamp */}
        <div className="mt-2 inline-flex items-baseline gap-0.5 rounded-[4px] border-2 border-[var(--graphite)] bg-[var(--paper-card-alt)] px-2.5 py-0.5 tabular-nums">
          <CountingNumber
            number={profile.final_score}
            fromNumber={0}
            decimalPlaces={1}
            className="font-sans text-lg font-bold text-[var(--graphite)] sm:text-xl"
          />
          <span className="font-sans text-[14px] font-medium text-[var(--graphite-soft)]">
            /10
          </span>
        </div>
      </div>
    </div>
  );
}
