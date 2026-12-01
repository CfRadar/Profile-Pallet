import { AnimatePresence, m } from "motion/react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ProfileListItem } from "@/components/list/ProfileListItem";
import { DoodleSearchEmpty } from "@/components/doodles/icons";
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
        <DoodleSearchEmpty className="mb-2 h-12 w-12 text-[var(--graphite-soft)]" />
        <p className="font-display text-xl text-[var(--graphite)]">
          Nothing matches that
        </p>
        <p className="mt-1 text-sm text-[var(--graphite-soft)]">
          Try another name, roll number, branch, or vertical.
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="min-h-0 flex-1 pr-1">
      <AnimatePresence mode="wait">
        <m.div
          key={year}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="flex flex-col pb-4"
        >
          {profiles.map((profile, idx) => (
            <m.div
              key={profile.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.15,
                delay: Math.min(idx * 0.014, 0.2),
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
