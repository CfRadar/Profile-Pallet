export interface RankPedestalConfig {
  rank: 1 | 2 | 3;
  overallScale: number;
  shardsDesktop: number;
  shardsCompact: number;
  glowIntensity: number;
  elementCount: number;
  orbitGlyphsDesktop: number;
  orbitGlyphsCompact: number;
  orbitRadiusScale: number;
  orbitPeriodSec: number;
  particlesDesktop: number;
  particlesMobile: number;
  strikeIntervalSec: number;
  entranceDelaySec: number;
  label: string;
  metalColor: string;
}

export const PEDESTAL_RANK_CONFIG: Record<1 | 2 | 3, RankPedestalConfig> = {
  1: {
    rank: 1,
    overallScale: 1.0,
    shardsDesktop: 9,
    shardsCompact: 5,
    glowIntensity: 1.0,
    elementCount: 3,
    orbitGlyphsDesktop: 6,
    orbitGlyphsCompact: 4,
    orbitRadiusScale: 1.0,
    orbitPeriodSec: 6,
    particlesDesktop: 40,
    particlesMobile: 20,
    strikeIntervalSec: 3,
    entranceDelaySec: 0.4,
    label: "1st",
    metalColor: "var(--metal-gold)",
  },
  2: {
    rank: 2,
    overallScale: 0.88,
    shardsDesktop: 6,
    shardsCompact: 4,
    glowIntensity: 0.7,
    elementCount: 2,
    orbitGlyphsDesktop: 4,
    orbitGlyphsCompact: 3,
    orbitRadiusScale: 0.85,
    orbitPeriodSec: 9,
    particlesDesktop: 24,
    particlesMobile: 12,
    strikeIntervalSec: 5,
    entranceDelaySec: 0.2,
    label: "2nd",
    metalColor: "var(--metal-silver)",
  },
  3: {
    rank: 3,
    overallScale: 0.78,
    shardsDesktop: 4,
    shardsCompact: 2,
    glowIntensity: 0.5,
    elementCount: 1,
    orbitGlyphsDesktop: 3,
    orbitGlyphsCompact: 2,
    orbitRadiusScale: 0.7,
    orbitPeriodSec: 12,
    particlesDesktop: 14,
    particlesMobile: 7,
    strikeIntervalSec: 8,
    entranceDelaySec: 0,
    label: "3rd",
    metalColor: "var(--metal-bronze)",
  },
};

export interface RankEffectIntensity {
  glyphCount: number;
  radiusScale: number;
  ringPeriodSec: number;
  glyphScale: number;
  particlesDesktop: number;
  particlesMobile: number;
  smudgeMin: number;
  smudgeMax: number;
  topEffectScale: number;
  strikeIntervalSec: number;
}

export const EFFECT_INTENSITY: Record<1 | 2 | 3, RankEffectIntensity> = {
  1: {
    glyphCount: 6,
    radiusScale: 1.0,
    ringPeriodSec: 6,
    glyphScale: 1.0,
    particlesDesktop: 40,
    particlesMobile: 20,
    smudgeMin: 0.25,
    smudgeMax: 0.55,
    topEffectScale: 1.0,
    strikeIntervalSec: 3,
  },
  2: {
    glyphCount: 4,
    radiusScale: 0.85,
    ringPeriodSec: 9,
    glyphScale: 0.85,
    particlesDesktop: 24,
    particlesMobile: 12,
    smudgeMin: 0.18,
    smudgeMax: 0.38,
    topEffectScale: 0.7,
    strikeIntervalSec: 5,
  },
  3: {
    glyphCount: 3,
    radiusScale: 0.7,
    ringPeriodSec: 12,
    glyphScale: 0.72,
    particlesDesktop: 14,
    particlesMobile: 7,
    smudgeMin: 0.12,
    smudgeMax: 0.26,
    topEffectScale: 0.5,
    strikeIntervalSec: 8,
  },
};
