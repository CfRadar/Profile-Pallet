import { AnimatePresence, m } from "motion/react";
import { PodiumColumn } from "@/components/podium/PodiumColumn";
import type { ProfileRecord, YearKey } from "@/types/profile";

interface PodiumProps {
  year: YearKey;
  topThree: ProfileRecord[];
  onSelect: (profile: ProfileRecord) => void;
}

export function Podium({ year, topThree, onSelect }: PodiumProps) {
  const first = topThree[0];
  const second = topThree[1];
  const third = topThree[2];

  if (!first || !second || !third) {
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      <m.div
        key={year}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="mx-auto flex w-full max-w-4xl items-end justify-center gap-2.5 px-1 sm:gap-5 sm:px-4 md:gap-7"
      >
        {/* Order left to right: 2nd, 1st, 3rd */}
        <PodiumColumn profile={second} rank={2} onSelect={onSelect} />
        <PodiumColumn profile={first} rank={1} onSelect={onSelect} />
        <PodiumColumn profile={third} rank={3} onSelect={onSelect} />
      </m.div>
    </AnimatePresence>
  );
}
