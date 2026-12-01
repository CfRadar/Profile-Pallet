import {
  DoodleCrown,
  DoodleLaurel,
  DoodleRibbonMedal,
  DoodleStarRibbon,
} from "@/components/doodles/icons/decorations";

interface RankFurnitureProps {
  rank: 1 | 2 | 3;
}

export function RankFurniture({ rank }: RankFurnitureProps) {
  if (rank === 1) {
    return (
      <div
        aria-hidden="true"
        className="mb-1 flex flex-col items-center text-[var(--metal-gold)]"
      >
        <DoodleCrown className="h-5 w-7 sm:h-6 sm:w-8" />
        <DoodleLaurel className="-mt-1 h-4 w-14 text-[var(--graphite)]/75 sm:h-5 sm:w-16" />
      </div>
    );
  }

  if (rank === 2) {
    return (
      <div
        aria-hidden="true"
        className="mb-1 flex items-center justify-center text-[var(--metal-silver)]"
      >
        <DoodleRibbonMedal className="h-5 w-5 sm:h-6 sm:w-6" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mb-1 flex items-center justify-center text-[var(--metal-bronze)]"
    >
      <DoodleStarRibbon className="h-5 w-5 sm:h-6 sm:w-6" />
    </div>
  );
}
