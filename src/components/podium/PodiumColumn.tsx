import { Crown } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CountingNumber } from "@/components/animate-ui/primitives/texts/counting-number";
import { PodiumEffects } from "@/components/podium/PodiumEffects";
import { getInitials } from "@/data/profiles";
import { cn } from "@/lib/utils";
import type { ProfileRecord } from "@/types/profile";

interface PodiumColumnProps {
  profile: ProfileRecord;
  rank: 1 | 2 | 3;
  onSelect: (profile: ProfileRecord) => void;
}

const RANK_CONFIG: Record<
  1 | 2 | 3,
  {
    delay: number;
    heightClass: string;
    gradientClass: string;
    ringClass: string;
    badgeClass: string;
    label: string;
  }
> = {
  3: {
    delay: 0,
    heightClass: "h-[168px] sm:h-[210px] md:h-[230px]",
    gradientClass:
      "border-orange-400/35 bg-gradient-to-b from-orange-500/25 via-amber-900/20 to-[#140d08]/90",
    ringClass: "border-orange-300/60 ring-2 ring-orange-400/20",
    badgeClass: "bg-orange-400/20 text-orange-200 border-orange-400/40",
    label: "3rd",
  },
  2: {
    delay: 0.15,
    heightClass: "h-[205px] sm:h-[255px] md:h-[280px]",
    gradientClass:
      "border-slate-300/35 bg-gradient-to-b from-slate-300/22 via-slate-700/20 to-[#0e111a]/90",
    ringClass: "border-slate-200/60 ring-2 ring-slate-300/20",
    badgeClass: "bg-slate-300/20 text-slate-100 border-slate-300/40",
    label: "2nd",
  },
  1: {
    delay: 0.3,
    heightClass: "h-[246px] sm:h-[305px] md:h-[336px]",
    gradientClass:
      "border-amber-300/50 bg-gradient-to-b from-amber-400/30 via-amber-700/20 to-[#151107]/92",
    ringClass: "border-amber-300/80 ring-4 ring-amber-400/25",
    badgeClass: "bg-amber-400/25 text-amber-100 border-amber-300/50",
    label: "1st",
  },
};

export function PodiumColumn({ profile, rank, onSelect }: PodiumColumnProps) {
  const reduceMotion = useReducedMotion();
  const cfg = RANK_CONFIG[rank];

  const columnTransition = reduceMotion
    ? { duration: 0.2 }
    : {
        type: "spring" as const,
        stiffness: 260,
        damping: 22,
        delay: cfg.delay,
      };

  const avatarTransition = reduceMotion
    ? { duration: 0.2 }
    : {
        type: "spring" as const,
        stiffness: 320,
        damping: 20,
        delay: cfg.delay + 0.18,
      };

  return (
    <m.button
      type="button"
      onClick={() => onSelect(profile)}
      whileHover={reduceMotion ? undefined : { y: -4, scale: 1.03 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      aria-label={`Rank ${rank}: ${profile.name}, ${profile.branch}, score ${profile.final_score.toFixed(1)} out of 10. View details.`}
      className="group flex min-w-0 flex-1 flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl"
    >
      {/* Avatar & Crown */}
      <m.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={avatarTransition}
        className="relative mb-2.5 flex flex-col items-center sm:mb-3"
      >
        {rank === 1 && (
          <m.div
            aria-hidden="true"
            animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="mb-1 text-amber-300 drop-shadow"
          >
            <Crown className="h-5 w-5 sm:h-6 sm:w-6" />
          </m.div>
        )}

        <Avatar
          className={cn(
            "h-12 w-12 border-2 transition-transform sm:h-16 sm:w-16 md:h-[72px] md:w-[72px]",
            cfg.ringClass,
          )}
        >
          {profile.profile_image_url && (
            <AvatarImage src={profile.profile_image_url} alt={profile.name} />
          )}
          <AvatarFallback className="bg-[#121424] text-sm font-bold text-zinc-100 sm:text-base">
            {getInitials(profile.name)}
          </AvatarFallback>
        </Avatar>
      </m.div>

      {/* Column Body */}
      <m.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 42 }}
        animate={{ opacity: 1, y: 0 }}
        transition={columnTransition}
        className={cn(
          "relative flex w-full flex-col items-center justify-between rounded-2xl border px-2 py-3 text-center backdrop-blur-md sm:px-4 sm:py-5",
          cfg.heightClass,
          cfg.gradientClass,
        )}
      >
        <PodiumEffects rank={rank} />

        <div className="relative z-10 flex w-full flex-col items-center gap-1.5">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider sm:text-xs",
              cfg.badgeClass,
            )}
          >
            {cfg.label}
          </span>

          <h2 className="mt-1 w-full truncate text-xs font-semibold text-white sm:text-base md:text-lg">
            {profile.name}
          </h2>
        </div>

        <div className="relative z-10 flex w-full flex-col items-center gap-1">
          <div className="flex items-baseline gap-0.5 tabular-nums">
            <CountingNumber
              number={profile.final_score}
              fromNumber={0}
              decimalPlaces={1}
              delay={Math.round((cfg.delay + 0.15) * 1000)}
              className="text-xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl"
            />
            <span className="text-[11px] font-medium text-zinc-300/80 sm:text-xs">
              /10
            </span>
          </div>

          <span className="max-w-full truncate rounded-md bg-black/25 px-2 py-0.5 text-[10px] font-medium text-zinc-200/90 sm:text-xs">
            {profile.branch}
          </span>
        </div>
      </m.div>
    </m.button>
  );
}
