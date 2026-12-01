import { m, useReducedMotion } from "motion/react";

interface PodiumEffectsProps {
  rank: 1 | 2 | 3;
}

const SPARKLES = [
  { left: "16%", delay: 0, duration: 2.8 },
  { left: "38%", delay: 0.7, duration: 3.1 },
  { left: "64%", delay: 1.3, duration: 2.6 },
  { left: "82%", delay: 0.4, duration: 3.0 },
];

export function PodiumEffects({ rank }: PodiumEffectsProps) {
  const reduceMotion = useReducedMotion();

  if (rank === 1) {
    return (
      <>
        {/* Pulsing outer gold glow via opacity animation */}
        <m.div
          aria-hidden="true"
          animate={reduceMotion ? undefined : { opacity: [0.35, 0.72, 0.35] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -inset-1.5 -z-10 rounded-3xl"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(245, 197, 66, 0.42), rgba(245, 197, 66, 0) 72%)",
          }}
        />

        {/* Continuous diagonal shimmer sweep */}
        {!reduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          >
            <div
              className="animate-podium-shimmer absolute inset-y-0 w-1/2"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255, 244, 196, 0.24) 50%, transparent 100%)",
                animation: "podium-shimmer 3.2s infinite ease-in-out",
              }}
            />
          </div>
        )}

        {/* Small rising sparkle particles */}
        {!reduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          >
            {SPARKLES.map((sp, i) => (
              <m.span
                key={i}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: -90, opacity: [0, 0.9, 0] }}
                transition={{
                  duration: sp.duration,
                  delay: sp.delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                style={{ left: sp.left, bottom: "10%" }}
                className="absolute h-1.5 w-1.5 rounded-full bg-amber-200/90"
              />
            ))}
          </div>
        )}
      </>
    );
  }

  if (rank === 2) {
    return (
      <>
        {/* Soft cool-white glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl opacity-45"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(212, 220, 232, 0.28), rgba(212, 220, 232, 0) 72%)",
          }}
        />
        {/* Slower metallic sheen sweep */}
        {!reduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          >
            <div
              className="animate-podium-shimmer absolute inset-y-0 w-1/2"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(241, 245, 249, 0.16) 50%, transparent 100%)",
                animation: "podium-shimmer 5.2s infinite ease-in-out",
              }}
            />
          </div>
        )}
      </>
    );
  }

  // Rank 3: Bronze / copper ember glow, breathing border, subtle gradient shift
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl opacity-45"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(217, 130, 69, 0.3), rgba(217, 130, 69, 0) 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-podium-breathe pointer-events-none absolute inset-0 rounded-2xl border border-orange-300/35"
        style={{
          animation: reduceMotion ? "none" : "podium-breathe 3.6s infinite ease-in-out",
        }}
      />
    </>
  );
}
