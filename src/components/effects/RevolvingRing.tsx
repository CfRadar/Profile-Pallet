import type { ReactNode } from "react";
import { m } from "motion/react";

interface RevolvingRingProps {
  count: number;
  radiusPx: number;
  periodSec: number;
  keepUpright?: boolean;
  paused?: boolean;
  renderGlyph: (index: number) => ReactNode;
}

export function RevolvingRing({
  count,
  radiusPx,
  periodSec,
  keepUpright = true,
  paused = false,
  renderGlyph,
}: RevolvingRingProps) {
  const items = Array.from({ length: count });

  return (
    <m.div
      aria-hidden="true"
      style={{ willChange: paused ? "auto" : "transform" }}
      animate={paused ? undefined : { rotate: 360 }}
      transition={
        paused
          ? undefined
          : { duration: periodSec, repeat: Infinity, ease: "linear" }
      }
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      {items.map((_, idx) => {
        const angleRad = (idx / count) * Math.PI * 2;
        const x = Math.cos(angleRad) * radiusPx;
        const y = Math.sin(angleRad) * radiusPx;

        return (
          <div
            key={idx}
            style={{
              transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
            }}
            className="absolute flex items-center justify-center"
          >
            {keepUpright && !paused ? (
              <m.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: periodSec,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {renderGlyph(idx)}
              </m.div>
            ) : (
              <div>{renderGlyph(idx)}</div>
            )}
          </div>
        );
      })}
    </m.div>
  );
}
