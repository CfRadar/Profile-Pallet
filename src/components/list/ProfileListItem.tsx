import { memo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Stamp } from "@/components/sketch";
import { DoodleArrowRight } from "@/components/doodles/icons";
import { getInitials } from "@/data/profiles";
import { cn } from "@/lib/utils";
import type { ProfileRecord } from "@/types/profile";

interface ProfileListItemProps {
  profile: ProfileRecord;
  isActive: boolean;
  onSelect: (profile: ProfileRecord) => void;
}

function getRankColor(rank: number): string | null {
  if (rank === 1) return "var(--metal-gold)";
  if (rank === 2) return "var(--metal-silver)";
  if (rank === 3) return "var(--metal-bronze)";
  return null;
}

export const ProfileListItem = memo(function ProfileListItem({
  profile,
  isActive,
  onSelect,
}: ProfileListItemProps) {
  const isUnreachable = profile.status === "unreachable";
  const rankColor = getRankColor(profile.rank);

  return (
    <button
      type="button"
      onClick={() => onSelect(profile)}
      style={{ contentVisibility: "auto", containIntrinsicSize: "58px" }}
      className={cn(
        "group relative flex min-h-[56px] w-full items-center gap-2.5 border-b border-[var(--pencil-blue)]/10 px-2 py-2 text-left transition-colors",
        isActive
          ? "bg-[var(--year-accent-soft)] text-[var(--graphite)]"
          : "bg-[var(--paper-card)] text-[var(--graphite)] hover:bg-[var(--year-accent-soft)]/45",
      )}
    >
      {isActive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 bottom-0 h-[2.5px]"
          style={{ backgroundColor: "var(--year-accent)" }}
        />
      )}

      {rankColor ? (
        <span
          style={{ borderColor: rankColor, color: "var(--graphite)" }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 bg-[var(--paper-card)] font-display text-[18px] font-bold tabular-nums"
        >
          {profile.rank}
        </span>
      ) : (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center font-display text-[18px] tabular-nums text-[var(--graphite-soft)]">
          {profile.rank}
        </span>
      )}

      <Avatar className="h-8 w-8 shrink-0 border-[1.5px] border-[var(--graphite)] bg-[var(--paper-card-alt)]">
        {profile.profile_image_url && (
          <AvatarImage src={profile.profile_image_url} alt={profile.name} />
        )}
        <AvatarFallback className="bg-[var(--paper-card-alt)] font-body text-[14px] font-bold text-[var(--graphite)]">
          {getInitials(profile.name)}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          {isActive && (
            <DoodleArrowRight
              className="h-4 w-4 shrink-0"
              style={{ color: "var(--year-accent)" }}
            />
          )}
          <span className="truncate text-[18px] font-normal leading-tight text-[var(--graphite)]">
            {profile.name}
          </span>
          {isUnreachable && (
            <Stamp
              seed={`unreach-${profile.id}`}
              color="var(--text-red)"
              className="px-1.5 py-0 text-[14px]"
            >
              Unreachable
            </Stamp>
          )}
        </div>
        <p className="truncate font-body text-[14px] text-[var(--graphite-soft)]">
          {profile.branch}
        </p>
      </div>

      <span className="shrink-0 rounded-[50%_46%_52%_48%] border-[1.8px] border-[var(--graphite)] bg-[var(--paper-card)] px-2.5 py-0.5 text-[16px] font-semibold tabular-nums text-[var(--graphite)]">
        {profile.final_score.toFixed(1)}
      </span>
    </button>
  );
});
