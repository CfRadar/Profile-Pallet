import { m } from "motion/react";
import { LineBoil } from "@/components/sketch";
import { RevolvingRing } from "@/components/effects/RevolvingRing";
import { EFFECT_INTENSITY } from "@/components/effects/effectConfig";
import { useIsMobile } from "@/hooks/useIsMobile";

interface ElementEffectProps {
  rank: 1 | 2 | 3;
  paused: boolean;
}

function WaterGlyphBoil({
  isCrest,
  scale,
  paused,
}: {
  isCrest: boolean;
  scale: number;
  paused: boolean;
}) {
  const size = Math.round(20 * scale);
  if (isCrest) {
    const c0 = (
      <svg viewBox="0 0 24 22" width={size} height={size} fill="none">
        <path
          d="M3 16 C6 9, 13 5, 18 8 C20 9.5, 19.5 13, 16.5 13 C14.5 13, 14 11, 15.5 10"
          stroke="#1d3f78"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
    const c1 = (
      <svg viewBox="0 0 24 22" width={size} height={size} fill="none">
        <path
          d="M3.5 16.5 C6.5 9.4, 13.3 5.2, 18.2 8.2 C20.1 9.8, 19.2 13.2, 16.2 13.2 C14.3 13.1, 14.2 10.8, 15.7 10.2"
          stroke="#2f7fd1"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
    const c2 = (
      <svg viewBox="0 0 24 22" width={size} height={size} fill="none">
        <path
          d="M2.8 15.8 C5.8 8.7, 12.7 4.9, 17.8 7.9 C19.8 9.2, 19.7 12.8, 16.7 12.8 C14.7 12.9, 13.9 11.2, 15.3 9.9"
          stroke="#3bb8d6"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
    return <LineBoil variants={[c0, c1, c2]} paused={paused} />;
  }

  const d0 = (
    <svg viewBox="0 0 24 26" width={size} height={size} fill="none">
      <path
        d="M12 3 C15.8 8.8, 18.5 13, 18.3 16.8 C18.1 20.5, 15.4 23, 12 23 C8.6 23, 5.9 20.5, 5.7 16.8 C5.5 13, 8.2 8.8, 12 3 Z"
        fill="#3bb8d6"
        fillOpacity="0.38"
        stroke="#1d3f78"
        strokeWidth="1.9"
      />
    </svg>
  );
  const d1 = (
    <svg viewBox="0 0 24 26" width={size} height={size} fill="none">
      <path
        d="M12.3 2.8 C16.1 8.5, 18.3 13.2, 18.1 17 C17.9 20.7, 15.2 23.1, 11.8 23.1 C8.4 23.1, 6.1 20.3, 5.9 16.6 C5.7 12.8, 8.5 8.5, 12.3 2.8 Z"
        fill="#2f7fd1"
        fillOpacity="0.35"
        stroke="#1d3f78"
        strokeWidth="1.9"
      />
    </svg>
  );
  const d2 = (
    <svg viewBox="0 0 24 26" width={size} height={size} fill="none">
      <path
        d="M11.7 3.3 C15.5 9.1, 18.7 12.8, 18.5 16.6 C18.3 20.3, 15.6 22.9, 12.2 22.9 C8.8 22.9, 5.7 20.7, 5.5 17 C5.3 13.3, 7.9 9.1, 11.7 3.3 Z"
        fill="#3bb8d6"
        fillOpacity="0.45"
        stroke="#2f7fd1"
        strokeWidth="1.9"
      />
    </svg>
  );
  return <LineBoil variants={[d0, d1, d2]} paused={paused} />;
}

export function WaterAvatarEffect({ rank, paused }: ElementEffectProps) {
  const isMobile = useIsMobile();
  const cfg = EFFECT_INTENSITY[rank];
  const baseRadius = isMobile ? 42 : 58;
  const radiusPx = Math.round(baseRadius * cfg.radiusScale);
  const rippleCount = rank === 1 ? 3 : rank === 2 ? 2 : 1;

  return (
    <>
      {/* Cool blue smudge behind avatar */}
      <m.div
        aria-hidden="true"
        animate={
          paused
            ? { opacity: cfg.smudgeMin }
            : { opacity: [cfg.smudgeMin, cfg.smudgeMax, cfg.smudgeMin] }
        }
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-4 -z-10 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(47, 127, 209, 0.45) 0%, rgba(59, 184, 214, 0) 70%)",
        }}
      />

      {/* Expanding ripple rings at base of avatar */}
      {!paused &&
        Array.from({ length: rippleCount }).map((_, i) => (
          <m.span
            key={i}
            aria-hidden="true"
            initial={{ scale: 0.75, opacity: 0.5 }}
            animate={{ scale: 1.55, opacity: 0 }}
            transition={{
              duration: 2.4,
              delay: i * 0.75,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="pointer-events-none absolute -bottom-1 h-6 w-14 rounded-full border-[1.5px] border-[#2f7fd1]/60"
          />
        ))}

      <RevolvingRing
        count={cfg.glyphCount}
        radiusPx={radiusPx}
        periodSec={cfg.ringPeriodSec}
        paused={paused}
        renderGlyph={(idx) => (
          <WaterGlyphBoil
            isCrest={rank !== 3 && idx % 2 === 1}
            scale={cfg.glyphScale}
            paused={paused}
          />
        )}
      />
    </>
  );
}

export function WaterColumnEffect({ rank, paused }: ElementEffectProps) {
  const isMobile = useIsMobile();
  const cfg = EFFECT_INTENSITY[rank];
  const bubbleCount = isMobile ? cfg.particlesMobile : cfg.particlesDesktop;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Seamless scrolling wave line across column top */}
      <div
        className="absolute -top-1 inset-x-0 h-5 overflow-hidden"
        style={{ transform: `scaleY(${cfg.topEffectScale})`, transformOrigin: "bottom center" }}
      >
        <div
          className="animate-wave-scroll flex w-[200%]"
          style={{
            animation: paused ? "none" : "wave-scroll 3.8s linear infinite",
          }}
        >
          <svg viewBox="0 0 200 18" className="h-5 w-1/2" preserveAspectRatio="none">
            <path
              d="M0 10 Q25 3, 50 10 T100 10 T150 10 T200 10"
              fill="none"
              stroke="#2f7fd1"
              strokeWidth="2.2"
            />
          </svg>
          <svg viewBox="0 0 200 18" className="h-5 w-1/2" preserveAspectRatio="none">
            <path
              d="M0 10 Q25 3, 50 10 T100 10 T150 10 T200 10"
              fill="none"
              stroke="#2f7fd1"
              strokeWidth="2.2"
            />
          </svg>
        </div>
      </div>

      {/* Rising bubbles */}
      {!paused &&
        Array.from({ length: bubbleCount }).map((_, i) => {
          const leftPct = 12 + ((i * 73) % 76);
          return (
            <m.span
              key={i}
              initial={{ y: 0, x: 0, opacity: 0 }}
              animate={{
                y: -85,
                x: [0, i % 2 === 0 ? 5 : -5, 0],
                opacity: [0, 0.75, 0],
              }}
              transition={{
                duration: 2.6 + (i % 3) * 0.5,
                delay: (i * 0.35) % 2.2,
                repeat: Infinity,
                ease: "easeOut",
              }}
              style={{ left: `${leftPct}%`, bottom: "14%" }}
              className="absolute h-2 w-2 rounded-full border-[1.5px] border-[#1d3f78]/70 bg-[#3bb8d6]/30"
            />
          );
        })}
    </div>
  );
}
