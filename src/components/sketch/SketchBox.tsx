import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";
import { getSketchBoxPaths } from "@/lib/sketchCache";
import { Tape } from "@/components/sketch/Tape";
import { PaperClip } from "@/components/sketch/PaperClip";
import { cn } from "@/lib/utils";

export interface SketchBoxProps {
  children: ReactNode;
  seed: string | number;
  roughness?: number;
  strokeWidth?: number;
  fill?: "none" | "hatch" | "cross-hatch" | "solid-paper";
  paperColor?: string;
  hatchColor?: string;
  hatchAngle?: number;
  hatchGap?: number;
  color?: string;
  edge?: "cut" | "torn" | "none";
  tape?: "none" | "top" | "corners";
  tapeColor?: string;
  clip?: boolean;
  drawIn?: boolean;
  drawDelay?: number;
  shadow?: boolean;
  className?: string;
  contentClassName?: string;
}

export function SketchBox({
  children,
  seed,
  roughness = 1.2,
  strokeWidth = 1.8,
  fill = "solid-paper",
  paperColor = "var(--paper-card)",
  hatchColor,
  hatchAngle = 45,
  hatchGap = 7,
  color = "var(--graphite)",
  edge = "cut",
  tape = "none",
  tapeColor,
  clip = false,
  drawIn = false,
  drawDelay = 0,
  shadow = true,
  className,
  contentClassName,
}: SketchBoxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    updateSize();

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateSize);
    });
    observer.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const paths = useMemo(() => {
    if (size.w < 16 || size.h < 16) return null;
    return getSketchBoxPaths({
      seed,
      width: size.w,
      height: size.h,
      roughness,
      strokeWidth,
      fill,
      hatchAngle,
      hatchGap,
      edge,
    });
  }, [seed, size.w, size.h, roughness, strokeWidth, fill, hatchAngle, hatchGap, edge]);

  const shouldDraw = drawIn && !reduceMotion;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative",
        shadow && "paper-shadow",
        className,
      )}
    >
      {tape === "top" && <Tape seed={seed} color={tapeColor} variant="top" />}
      {tape === "corners" && (
        <>
          <Tape seed={`${seed}-l`} color={tapeColor} variant="corner-left" />
          <Tape seed={`${seed}-r`} color={tapeColor} variant="corner-right" />
        </>
      )}
      {clip && <PaperClip />}

      {paths && size.w > 0 && size.h > 0 && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          {fill !== "none" && (
            <path d={paths.paperPath} fill={paperColor} stroke="none" />
          )}

          {paths.fillPaths.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={hatchColor ?? color}
              strokeOpacity={0.22}
              strokeWidth={1.1}
              strokeLinecap="round"
            />
          ))}

          {paths.strokePrimary &&
            (shouldDraw ? (
              <m.path
                d={paths.strokePrimary}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  pathLength: { duration: 0.42, delay: drawDelay, ease: "easeOut" },
                  opacity: { duration: 0.12, delay: drawDelay },
                }}
              />
            ) : (
              <path
                d={paths.strokePrimary}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

          {paths.strokeSecondary && (
            <path
              d={paths.strokeSecondary}
              fill="none"
              stroke={color}
              strokeOpacity={0.55}
              strokeWidth={Math.max(0.9, strokeWidth * 0.72)}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      )}

      <div className={cn("relative z-10", contentClassName)}>{children}</div>
    </div>
  );
}
