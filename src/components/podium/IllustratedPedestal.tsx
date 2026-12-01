import { m } from "motion/react";
import { PEDESTAL_RANK_CONFIG } from "@/components/effects/effectConfig";
import type { YearKey } from "@/types/profile";

interface IllustratedPedestalProps {
  year: YearKey;
  rank: 1 | 2 | 3;
  compact: boolean;
  staticPose: boolean;
}

const SHAFT_HEIGHT: Record<1 | 2 | 3, number> = {
  1: 168,
  2: 126,
  3: 92,
};

const YEAR_SHAFT_PALETTE: Record<
  YearKey,
  { lit: string; mid: string; shadow: string; stripe: string }
> = {
  "1st": {
    lit: "#fde8d7",
    mid: "#f9d5ba",
    shadow: "#eec09e",
    stripe: "#d95d24",
  },
  "2nd": {
    lit: "#dff1fb",
    mid: "#c8e4f5",
    shadow: "#b0d5ec",
    stripe: "#1e78b4",
  },
  "3rd": {
    lit: "#ebe6fa",
    mid: "#d9d0f5",
    shadow: "#c6b9ec",
    stripe: "#6342c7",
  },
};

const FERRULE_PALETTE: Record<
  1 | 2 | 3,
  { lit: string; mid: string; shadow: string }
> = {
  1: { lit: "#f5d77f", mid: "#e0b341", shadow: "#b88920" }, // Gold
  2: { lit: "#eef2f6", mid: "#cbd4de", shadow: "#9ba6b2" }, // Silver
  3: { lit: "#eab68d", mid: "#cf8c5a", shadow: "#a46437" }, // Bronze
};

export function IllustratedPedestal({
  year,
  rank,
  staticPose,
}: IllustratedPedestalProps) {
  const cfg = PEDESTAL_RANK_CONFIG[rank];
  const shaft = YEAR_SHAFT_PALETTE[year];
  const ferrule = FERRULE_PALETTE[rank];
  const shaftH = SHAFT_HEIGHT[rank];
  const totalH = 74 + shaftH; // eraser(26) + ferrule(26) + shaft + shadow(22)
  const delay = rank === 3 ? 0 : rank === 2 ? 0.14 : 0.28;

  return (
    <m.div
      initial={staticPose ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        staticPose
          ? { duration: 0 }
          : { type: "spring", stiffness: 280, damping: 24, delay }
      }
      className="relative z-20 w-full select-none"
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 180 ${totalH}`}
        className="mx-auto h-auto w-full max-w-[175px] overflow-visible"
      >
        {/* Ground pencil shadow */}
        <ellipse
          cx="90"
          cy={totalH - 8}
          rx="62"
          ry="8"
          fill="rgba(23, 28, 25, 0.16)"
        />
        <path
          d={`M34 ${totalH - 8} Q90 ${totalH - 2} 146 ${totalH - 8}`}
          fill="none"
          stroke="#171c19"
          strokeWidth="1.2"
          strokeOpacity="0.35"
          strokeLinecap="round"
        />

        {/* Pink Eraser Cap (top of pencil backside) */}
        <path
          d="M44 28 L44 16 C44 7, 136 7, 136 16 L136 28 Z"
          fill="#f6bcc0"
          stroke="#171c19"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Eraser right-side shading */}
        <path
          d="M112 10.5 C128 12, 136 14, 136 16 L136 28 L112 28 Z"
          fill="#e79ba1"
        />
        {/* Eraser left highlight */}
        <path
          d="M52 24 L52 16 C52 13, 62 11.5, 72 11"
          fill="none"
          stroke="#fde4e6"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M44 28 L44 16 C44 7, 136 7, 136 16 L136 28 Z"
          fill="none"
          stroke="#171c19"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Metal Ferrule (Gold / Silver / Bronze by rank) */}
        <rect
          x="42"
          y="28"
          width="24"
          height="26"
          fill={ferrule.lit}
        />
        <rect
          x="66"
          y="28"
          width="48"
          height="26"
          fill={ferrule.mid}
        />
        <rect
          x="114"
          y="28"
          width="24"
          height="26"
          fill={ferrule.shadow}
        />
        {/* Crimped horizontal grooves */}
        <line x1="42" y1="36" x2="138" y2="36" stroke="#171c19" strokeWidth="1.4" strokeOpacity="0.6" />
        <line x1="42" y1="45" x2="138" y2="45" stroke="#171c19" strokeWidth="1.4" strokeOpacity="0.6" />
        <rect
          x="42"
          y="28"
          width="96"
          height="26"
          rx="2"
          fill="none"
          stroke="#171c19"
          strokeWidth="2.2"
        />

        {/* Hexagonal Pencil Shaft (3 clean vertical facets) */}
        {/* Left lit facet */}
        <rect
          x="44"
          y="54"
          width="22"
          height={shaftH}
          fill={shaft.lit}
          stroke="#171c19"
          strokeWidth="1.4"
        />
        {/* Center mid facet */}
        <rect
          x="66"
          y="54"
          width="48"
          height={shaftH}
          fill={shaft.mid}
          stroke="#171c19"
          strokeWidth="1.4"
        />
        {/* Right shadow facet */}
        <rect
          x="114"
          y="54"
          width="22"
          height={shaftH}
          fill={shaft.shadow}
          stroke="#171c19"
          strokeWidth="1.4"
        />

        {/* Subtle diagonal pencil hatching on right shadow facet */}
        {Array.from({ length: Math.floor(shaftH / 16) }).map((_, i) => {
          const y = 62 + i * 16;
          return (
            <line
              key={i}
              x1="118"
              y1={y}
              x2="132"
              y2={y + 8}
              stroke="#171c19"
              strokeWidth="1"
              strokeOpacity="0.28"
              strokeLinecap="round"
            />
          );
        })}

        {/* Year accent stripe along left edge */}
        <rect
          x="44"
          y="54"
          width="5"
          height={shaftH}
          fill={shaft.stripe}
          fillOpacity={0.75 * cfg.glowIntensity + 0.15}
        />

        {/* Outer crisp ink border around shaft */}
        <rect
          x="44"
          y="54"
          width="92"
          height={shaftH}
          fill="none"
          stroke="#171c19"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </m.div>
  );
}
