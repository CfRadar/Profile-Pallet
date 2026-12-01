import { useMemo } from "react";
import { useReducedMotion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { createRng, hashSeed } from "@/lib/seed";
import type { YearKey } from "@/types/profile";
import {
  DoodleBattery,
  DoodleBolt,
  DoodleCloud,
  DoodleCodeBrackets,
  DoodleCoffee,
  DoodleDroplet,
  DoodleFlame,
  DoodleGear,
  DoodleLightBulb,
  DoodlePaperBoat,
  DoodlePaperPlane,
  DoodlePencil,
  DoodleRocket,
  DoodleSparkle,
  DoodleSpiral,
  DoodleStar,
  DoodleTerminal,
  DoodleWave,
} from "@/components/doodles/icons/decorations";

interface MarginProps {
  year: YearKey;
  routeKey: string;
  calmMode?: boolean;
}

const SLOTS_DESKTOP = [
  { top: "8%", left: "3%" },
  { top: "14%", right: "4%" },
  { top: "42%", left: "2%" },
  { top: "46%", right: "3%" },
  { bottom: "18%", left: "4%" },
  { bottom: "12%", right: "5%" },
  { top: "74%", left: "6%" },
];

const SLOTS_MOBILE = [
  { top: "10%", right: "4%" },
  { bottom: "14%", left: "4%" },
  { bottom: "18%", right: "5%" },
];

const GENERAL_DOODLES = [
  DoodleStar,
  DoodleSparkle,
  DoodleCodeBrackets,
  DoodleTerminal,
  DoodlePencil,
  DoodleCoffee,
  DoodlePaperPlane,
  DoodleSpiral,
];

const YEAR_DOODLES: Record<YearKey, typeof GENERAL_DOODLES> = {
  "1st": [DoodleFlame, DoodleFlame, DoodleSparkle, DoodleRocket, DoodleLightBulb],
  "2nd": [DoodleDroplet, DoodleDroplet, DoodleWave, DoodlePaperBoat, DoodleCloud],
  "3rd": [DoodleBolt, DoodleBolt, DoodleGear, DoodleBattery, DoodleLightBulb],
};

export function Margin({ year, routeKey, calmMode = false }: MarginProps) {
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();

  const placements = useMemo(() => {
    const slots = isMobile ? SLOTS_MOBILE : SLOTS_DESKTOP;
    const rng = createRng(hashSeed(`${routeKey}-${year}-margin`));
    const pool = [...YEAR_DOODLES[year], ...GENERAL_DOODLES];

    return slots.map((pos, idx) => {
      const Icon = pool[Math.floor(rng() * pool.length)];
      const tilt = Math.round((rng() * 2 - 1) * 14);
      const delay = (idx * 0.45).toFixed(2);
      const isYearMotif = idx % 2 === 0;
      return { pos, Icon, tilt, delay, isYearMotif, key: `${routeKey}-${year}-${idx}` };
    });
  }, [isMobile, routeKey, year]);

  if (calmMode) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden md:left-[64px]"
    >
      {placements.map(({ pos, Icon, tilt, delay, isYearMotif, key }) => (
        <div
          key={key}
          style={{
            ...pos,
            color: isYearMotif ? "var(--year-accent)" : "var(--graphite-soft)",
            opacity: isYearMotif ? 0.34 : 0.28,
            transform: `rotate(${tilt}deg)`,
          }}
          className="absolute"
        >
          <div
            className={reduceMotion ? undefined : "animate-doodle-float"}
            style={
              reduceMotion
                ? undefined
                : { animation: `doodle-float 5.4s ease-in-out ${delay}s infinite` }
            }
          >
            <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
          </div>
        </div>
      ))}
    </div>
  );
}
