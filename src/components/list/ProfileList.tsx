import { AnimatePresence, m } from "motion/react";
import { SearchX } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ProfileListItem } from "@/components/list/ProfileListItem";
import type { ProfileRecord, YearKey } from "@/types/profile";

interface ProfileListProps {
  year: YearKey;
  profiles: ProfileRecord[];
  activeId?: string;
  onSelect: (profile: ProfileRecord) => void;
}

export function ProfileList({
  year,
  profiles,
  activeId,
  onSelect,
}: ProfileListProps) {
  if (profiles.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center">
        <SearchX className="mb-2.5 h-8 w-8 text-muted-foreground/70" aria-hidden="true" />
        <p className="text-sm font-medium text-zinc-200">No profiles found</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Try a different name, roll number, branch, or vertical.
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="min-h-0 flex-1 pr-1">
      <AnimatePresence mode="wait">
        <m.div
          key={year}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="flex flex-col gap-1 pb-4"
        >
          {profiles.map((profile, idx) => (
            <m.div
              key={profile.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.16,
                delay: Math.min(idx * 0.015, 0.22),
                ease: "easeOut",
              }}
            >
              <ProfileListItem
                profile={profile}
                isActive={profile.id === activeId}
                onSelect={onSelect}
              />
            </m.div>
          ))}
        </m.div>
      </AnimatePresence>
    </ScrollArea>
  );
}
