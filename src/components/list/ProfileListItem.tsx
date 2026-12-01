import { memo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getInitials } from "@/data/profiles";
import { cn } from "@/lib/utils";
import type { ProfileRecord } from "@/types/profile";

interface ProfileListItemProps {
  profile: ProfileRecord;
  isActive: boolean;
  onSelect: (profile: ProfileRecord) => void;
}

function getRankBadgeClass(rank: number): string {
  if (rank === 1) {
    return "border-amber-400/50 bg-amber-400/20 text-amber-200";
  }
  if (rank === 2) {
    return "border-slate-300/45 bg-slate-300/15 text-slate-200";
  }
  if (rank === 3) {
    return "border-orange-400/50 bg-orange-400/20 text-orange-200";
  }
  return "border-white/10 bg-white/[0.05] text-muted-foreground";
}

export const ProfileListItem = memo(function ProfileListItem({
  profile,
  isActive,
  onSelect,
}: ProfileListItemProps) {
  const isUnreachable = profile.status === "unreachable";

  return (
    <button
      type="button"
      onClick={() => onSelect(profile)}
      style={{ contentVisibility: "auto", containIntrinsicSize: "56px" }}
      className={cn(
        "group flex min-h-[52px] w-full items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive
          ? "border-primary/50 bg-primary/15 text-foreground"
          : "border-transparent bg-transparent text-zinc-200 hover:border-white/10 hover:bg-white/[0.05]",
      )}
    >
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold tabular-nums",
          getRankBadgeClass(profile.rank),
        )}
      >
        {profile.rank}
      </span>

      <Avatar className="h-8 w-8 shrink-0 border border-white/10">
        {profile.profile_image_url && (
          <AvatarImage src={profile.profile_image_url} alt={profile.name} />
        )}
        <AvatarFallback className="bg-white/[0.08] text-xs font-medium text-zinc-200">
          {getInitials(profile.name)}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-medium leading-tight">
            {profile.name}
          </span>
          {isUnreachable && (
            <Badge
              variant="destructive"
              className="h-4 px-1.5 text-[10px] font-medium"
            >
              Unreachable
            </Badge>
          )}
        </div>
        <p className="truncate text-xs text-muted-foreground">{profile.branch}</p>
      </div>

      <span className="shrink-0 text-sm font-semibold tabular-nums text-zinc-100">
        {profile.final_score.toFixed(1)}
      </span>
    </button>
  );
});
