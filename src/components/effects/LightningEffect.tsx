import { m } from "motion/react";
import { LineBoil } from "@/components/sketch";
import { RevolvingRing } from "@/components/effects/RevolvingRing";
import { EFFECT_INTENSITY } from "@/components/effects/effectConfig";
import { useIsMobile } from "@/hooks/useIsMobile";

interface ElementEffectProps {
  rank: 1 | 2 | 3;
  paused: boolean;
}

function BoltBoil({ scale, paused }: { scale: number; paused: boolean }) {
  const size = Math.round(20 * scale);
  const b0 = (
    <svg viewBox="0 0 24 26" width={size} height={size} fill="none">
      <path
        d="M14 2.5 L5.5 13.5 L11.5 13.8 L9.8 23.5 L18.8 11.8 L12.6 11.5 Z"
        fill="#0b0b10"
        stroke="#cfc8ff"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 2.5 L5.5 13.5 L11.5 13.8 L9.8 23.5 L18.8 11.8 L12.6 11.5 Z"
        fill="none"
        stroke="#252b27"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
  const b1 = (
    <svg viewBox="0 0 24 26" width={size} height={size} fill="none">
      <path
        d="M14.4 2.8 L5.9 13.3 L11.8 13.6 L9.5 23.2 L18.5 12.1 L12.8 11.7 Z"
        fill="#0b0b10"
        stroke="#cfc8ff"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
  const b2 = (
    <svg viewBox="0 0 24 26" width={size} height={size} fill="none">
      <path
        d="M13.6 2.3 L5.2 13.8 L11.2 14.0 L10.1 23.7 L19.0 11.5 L12.4 11.3 Z"
        fill="#0b0b10"
        stroke="#cfc8ff"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
  return <LineBoil variants={[b0, b1, b2]} paused={paused} />;
}

export function LightningAvatarEffect({ rank, paused }: ElementEffectProps) {
  const isMobile = useIsMobile();
  const cfg = EFFECT_INTENSITY[rank];
  const baseRadius = isMobile ? 42 : 58;
  const radiusPx = Math.round(baseRadius * cfg.radiusScale);

  return (
    <>
      {/* Dark ink smudge pulse behind avatar */}
      <m.div
        aria-hidden="true"
        animate={
          paused
            ? { opacity: cfg.smudgeMin }
            : { opacity: [cfg.smudgeMin, cfg.smudgeMax, cfg.smudgeMin] }
        }
        transition={{
          duration: cfg.strikeIntervalSec,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -inset-4 -z-10 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(11, 11, 16, 0.42) 0%, rgba(207, 200, 255, 0) 70%)",
        }}
      />

      {/* Periodic overhead black lightning strike */}
      {!paused && (
        <m.svg
          aria-hidden="true"
          viewBox="0 0 24 44"
          className="pointer-events-none absolute -top-10 h-11 w-6"
          animate={{ opacity: [0, 0, 1, 0.3, 1, 0, 0] }}
          transition={{
            duration: cfg.strikeIntervalSec,
            times: [0, 0.86, 0.89, 0.91, 0.94, 0.97, 1],
            repeat: Infinity,
          }}
        >
          <path
            d="M13 2 L7 19 L13 19 L8 41 L18 21 L12 21 Z"
            fill="#0b0b10"
            stroke="#cfc8ff"
            strokeWidth="1.2"
          />
        </m.svg>
      )}

      {/* Lightning bolts keep spinning (keepUpright=false) */}
      <RevolvingRing
        count={cfg.glyphCount}
        radiusPx={radiusPx}
        periodSec={cfg.ringPeriodSec}
        keepUpright={false}
        paused={paused}
        renderGlyph={() => <BoltBoil scale={cfg.glyphScale} paused={paused} />}
      />
    </>
  );
}

export function LightningColumnEffect({ rank, paused }: ElementEffectProps) {
  const isMobile = useIsMobile();
  const cfg = EFFECT_INTENSITY[rank];
  const sparkCount = isMobile ? cfg.particlesMobile : cfg.particlesDesktop;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible"
    >
      {/* Crackle arcs along column top */}
      <svg
        viewBox="0 0 120 20"
        className="absolute -top-3 inset-x-2 h-5 w-[calc(100%-16px)]"
        style={{ opacity: paused ? 0.5 : 0.85 }}
      >
        <path
          d="M8 14 L18 6 L26 13 L38 4 L48 12"
          fill="none"
          stroke="#0b0b10"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {rank !== 3 && (
          <path
            d="M72 13 L84 5 L94 14 L108 6"
            fill="none"
            stroke="#0b0b10"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
      </svg>

      {/* Spark marks */}
      {!paused &&
        Array.from({ length: sparkCount }).map((_, i) => {
          const leftPct = 10 + ((i * 67) % 80);
          const topPct = 15 + ((i * 37) % 60);
          return (
            <m.span
              key={i}
              animate={{ opacity: [0, 1, 0], scale: [0.6, 1.15, 0.6] }}
              transition={{
                duration: 0.9 + (i % 3) * 0.35,
                delay: (i * 0.25) % 2,
                repeat: Infinity,
              }}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className="absolute h-1.5 w-1.5 rotate-45 border border-[#cfc8ff] bg-[#0b0b10]"
            />
          );
        })}
    </div>
  );
}
