import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

interface AnimatedBackgroundProps {
  calmMode?: boolean;
}

export function AnimatedBackground({ calmMode = false }: AnimatedBackgroundProps) {
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState<boolean>(() =>
    typeof document !== "undefined"
      ? document.visibilityState === "hidden"
      : false,
  );

  useEffect(() => {
    const onVisibility = () => {
      setPaused(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const frozen = paused || Boolean(reduceMotion) || calmMode;
  const playState = frozen ? "paused" : "running";
  const cell = isMobile ? 20 : 24;
  const tile = cell * 5; // 100px mobile, 120px desktop
  const tileB = 192; // 1.6x desktop major-only parallax

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--paper)]"
    >
      {/* Liquid horizontal sway wrapper (reduced to +-8px) */}
      <div
        className="animate-graph-sway absolute inset-0"
        style={{
          opacity: calmMode ? 0.45 : 1,
          animationName: reduceMotion || calmMode ? "none" : "graph-sway",
          animationDuration: "9s",
          animationTimingFunction: "ease-in-out",
          animationIterationCount: "infinite",
          animationPlayState: playState,
        }}
      >
        {/* Grid Layer B (Desktop only parallax, 30% slower: 42s) */}
        {!isMobile && !calmMode && (
          <div
            className="animate-graph-b absolute -inset-[240px] opacity-35"
            style={{
              willChange: "transform",
              animationName: reduceMotion ? "none" : "graph-drift-b",
              animationDuration: "42s",
              animationTimingFunction: "linear",
              animationIterationCount: "infinite",
              animationPlayState: playState,
            }}
          >
            <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="graph-grid-b"
                  width={tileB}
                  height={tileB}
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d={`M ${tileB} 0 L 0 0 0 ${tileB}`}
                    fill="none"
                    stroke="var(--grid-major)"
                    strokeWidth="1.2"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#graph-grid-b)" />
            </svg>
          </div>
        )}

        {/* Grid Layer A (Primary graph paper, 30% slower: 26s, doodles <= 0.18) */}
        <div
          className={
            isMobile
              ? "animate-graph-a-mobile absolute -inset-[240px]"
              : "animate-graph-a absolute -inset-[240px]"
          }
          style={{
            willChange: calmMode ? "auto" : "transform",
            animationName:
              reduceMotion || calmMode
                ? "none"
                : isMobile
                  ? "graph-drift-a-mobile"
                  : "graph-drift-a",
            animationDuration: "26s",
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationPlayState: playState,
          }}
        >
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="graph-minor-pattern"
                width={cell}
                height={cell}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d={`M ${cell} 0 L 0 0 0 ${cell}`}
                  fill="none"
                  stroke="var(--grid-minor)"
                  strokeWidth="1"
                />
              </pattern>

              <pattern
                id="graph-major-pattern"
                width={tile}
                height={tile}
                patternUnits="userSpaceOnUse"
              >
                <rect width={tile} height={tile} fill="url(#graph-minor-pattern)" />
                <path
                  d={`M ${tile} 0 L 0 0 0 ${tile}`}
                  fill="none"
                  stroke="var(--grid-major)"
                  strokeWidth="1.4"
                />
              </pattern>

              <pattern
                id="graph-doodles-tile"
                width={tile * 4}
                height={tile * 4}
                patternUnits="userSpaceOnUse"
              >
                <rect width={tile * 4} height={tile * 4} fill="url(#graph-major-pattern)" />

                {!calmMode && (
                  <>
                    {/* Outer-edge faint plotted doodles (<= 0.18 opacity) */}
                    <g opacity="0.16" stroke="var(--graphite-soft)" fill="none" strokeWidth="1.2" strokeLinecap="round">
                      <path d="M 24 88 L 135 88 M 34 48 L 34 118" />
                      <path d="M 34 88 Q 56 54, 78 88 T 122 88" />
                    </g>

                    <g opacity="0.15" stroke="var(--graphite-soft)" fill="none" strokeWidth="1.1" strokeLinecap="round">
                      <path d={`M ${tile * 3 + 16} ${tile * 3 + 90} L ${tile * 3 + 96} ${tile * 3 + 90} L ${tile * 3 + 96} ${tile * 3 + 38} Z`} />
                    </g>

                    {!isMobile && (
                      <g opacity="0.16" stroke="var(--graphite-soft)" fill="none" strokeWidth="1.1" strokeLinecap="round">
                        <path d={`M ${tile * 3 + 18} 96 Q ${tile * 3 + 56} 28, ${tile * 3 + 94} 96`} />
                      </g>
                    )}
                  </>
                )}
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#graph-doodles-tile)" />
          </svg>
        </div>
      </div>

      {/* Reading Mask: soft paper-colored fade behind the main content area */}
      <div
        className="absolute inset-0 md:left-[64px]"
        style={{
          background:
            "radial-gradient(ellipse 74% 78% at 50% 48%, rgba(234, 244, 223, 0.72) 0%, rgba(234, 244, 223, 0.35) 60%, rgba(54, 92, 62, 0.12) 100%)",
        }}
      />
    </div>
  );
}
