import { m } from "motion/react";
import { LineBoil } from "@/components/sketch";
import { RevolvingRing } from "@/components/effects/RevolvingRing";
import { EFFECT_INTENSITY } from "@/components/effects/effectConfig";
import { useIsMobile } from "@/hooks/useIsMobile";

interface ElementEffectProps {
  rank: 1 | 2 | 3;
  paused: boolean;
}

function FlameBoil({ scale, paused }: { scale: number; paused: boolean }) {
  const size = Math.round(20 * scale);
  const v0 = (
    <svg viewBox="0 0 24 28" width={size} height={size} fill="none">
      <path
        d="M12 3 C16 8, 19 12, 18.5 17 C18 21.5, 15.5 24.5, 12 24.5 C8 24.5, 5.2 21, 5.5 16.5 C5.8 13, 8 10.5, 9.2 9 C9 11.5, 10.2 12.6, 11 12.8 C10.4 9.5, 11.1 6, 12 3 Z"
        fill="#ffc933"
        fillOpacity="0.45"
        stroke="#e63b2e"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
  const v1 = (
    <svg viewBox="0 0 24 28" width={size} height={size} fill="none">
      <path
        d="M12.5 2.5 C16.5 7.5, 18.5 12.2, 18.2 17.3 C17.8 21.7, 15.1 24.3, 11.8 24.4 C7.7 24.2, 5.4 20.8, 5.8 16.3 C6.1 12.8, 8.3 10.4, 9.4 9.3 C9.2 11.7, 10.5 12.7, 11.2 12.7 C10.8 9.2, 11.5 5.8, 12.5 2.5 Z"
        fill="#ff7a1a"
        fillOpacity="0.4"
        stroke="#252b27"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
  const v2 = (
    <svg viewBox="0 0 24 28" width={size} height={size} fill="none">
      <path
        d="M11.6 3.2 C15.2 8.2, 19.3 11.7, 18.9 16.9 C18.2 21.2, 15.8 24.6, 12.2 24.3 C8.2 24.4, 4.9 21.4, 5.2 16.9 C5.5 13.4, 7.4 10.9, 8.9 9.1 C8.9 11.3, 10.0 12.4, 10.9 12.9 C10.1 9.7, 10.7 6.3, 11.6 3.2 Z"
        fill="#ffc933"
        fillOpacity="0.5"
        stroke="#ff7a1a"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
  return <LineBoil variants={[v0, v1, v2]} paused={paused} />;
}

export function FireAvatarEffect({ rank, paused }: ElementEffectProps) {
  const isMobile = useIsMobile();
  const cfg = EFFECT_INTENSITY[rank];
  const baseRadius = isMobile ? 42 : 58;
  const radiusPx = Math.round(baseRadius * cfg.radiusScale);

  return (
    <>
      {/* Warm orange smudge behind avatar */}
      <m.div
        aria-hidden="true"
        animate={
          paused
            ? { opacity: cfg.smudgeMin }
            : { opacity: [cfg.smudgeMin, cfg.smudgeMax, cfg.smudgeMin] }
        }
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-4 -z-10 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 122, 26, 0.55) 0%, rgba(230, 59, 46, 0) 70%)",
        }}
      />

      <RevolvingRing
        count={cfg.glyphCount}
        radiusPx={radiusPx}
        periodSec={cfg.ringPeriodSec}
        paused={paused}
        renderGlyph={() => <FlameBoil scale={cfg.glyphScale} paused={paused} />}
      />
    </>
  );
}

export function FireColumnEffect({ rank, paused }: ElementEffectProps) {
  const isMobile = useIsMobile();
  const cfg = EFFECT_INTENSITY[rank];
  const emberCount = isMobile ? cfg.particlesMobile : cfg.particlesDesktop;
  const tongueCount = rank === 1 ? 6 : rank === 2 ? 4 : 3;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible"
    >
      {/* Flame tongues along column top edge */}
      <div
        className="absolute -top-4 inset-x-2 flex items-end justify-around"
        style={{ transform: `scaleY(${cfg.topEffectScale})`, transformOrigin: "bottom center" }}
      >
        {Array.from({ length: tongueCount }).map((_, i) => (
          <m.svg
            key={i}
            viewBox="0 0 18 22"
            className="h-5 w-4"
            style={{ transformOrigin: "bottom center" }}
            animate={
              paused
                ? undefined
                : { scaleY: [0.85, 1.18, 0.9], opacity: [0.75, 1, 0.78] }
            }
            transition={{
              duration: 1.1 + (i % 3) * 0.25,
              delay: i * 0.14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              d="M9 2 C13 7, 16 11, 15 16 C14.5 19.5, 12 21, 9 21 C6 21, 3.5 19.5, 3 16 C2 11, 5 7, 9 2 Z"
              fill={i % 2 === 0 ? "#ff7a1a" : "#ffc933"}
              fillOpacity="0.45"
              stroke="#e63b2e"
              strokeWidth="1.5"
            />
          </m.svg>
        ))}
      </div>

      {/* Rising embers */}
      {!paused &&
        Array.from({ length: emberCount }).map((_, i) => {
          const leftPct = 10 + ((i * 79) % 80);
          return (
            <m.span
              key={i}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: -72, opacity: [0, 0.9, 0] }}
              transition={{
                duration: 2.1 + (i % 4) * 0.4,
                delay: (i * 0.28) % 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
              style={{ left: `${leftPct}%`, bottom: "18%" }}
              className="absolute h-1.5 w-1.5 rounded-full border border-[#252b27]/40 bg-[#ffc933]"
            />
          );
        })}
    </div>
  );
}
