import { AnimatePresence, m, useReducedMotion } from "motion/react";

interface EraserTransitionProps {
  activeKey: string;
  isErasing: boolean;
}

export function EraserTransition({ activeKey, isErasing }: EraserTransitionProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {isErasing && (
        <m.div
          key={activeKey}
          aria-hidden="true"
          initial={{ x: "-115%", opacity: 0 }}
          animate={{ x: "115%", opacity: [0, 1, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.58, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
        >
          {/* Smudge trail */}
          <div
            className="h-44 w-56 rounded-full opacity-45"
            style={{
              background:
                "radial-gradient(circle, rgba(251, 250, 241, 0.92) 0%, rgba(234, 244, 223, 0) 75%)",
            }}
          />

          {/* Hand-drawn eraser SVG */}
          <svg
            viewBox="0 0 96 58"
            className="h-16 w-24 -rotate-12 drop-shadow-sm"
            fill="none"
          >
            <path
              d="M10 34 L48 8 L86 24 L48 50 Z"
              fill="#f4b6c2"
              stroke="#252b27"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M28 21 L66 37"
              stroke="#252b27"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <path
              d="M10 34 L10 42 L48 55 L86 31 L86 24"
              fill="#fbfaf1"
              fillOpacity="0.85"
              stroke="#252b27"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </m.div>
      )}
    </AnimatePresence>
  );
}
