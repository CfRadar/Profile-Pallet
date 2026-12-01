import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

const MAX_POINTS = 24;

export function PencilCursor({ calmMode = false }: { calmMode?: boolean }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pencilRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduceMotion || calmMode) {
      setEnabled(false);
      return;
    }
    const fine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(fine);
  }, [reduceMotion, calmMode]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const pencil = pencilRef.current;
    if (!canvas || !pencil) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const points: TrailPoint[] = [];
    let pointerX = -100;
    let pointerY = -100;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      const target = e.target as HTMLElement | null;
      const overInteractive = Boolean(
        target?.closest("input, textarea, a, button, [role='tab']"),
      );
      visible = !overInteractive;
      if (visible) {
        points.push({ x: pointerX, y: pointerY, age: 0 });
        if (points.length > MAX_POINTS) points.shift();
      }
    };

    const onLeave = () => {
      visible = false;
    };

    const loop = () => {
      pencil.style.opacity = visible ? "1" : "0";
      pencil.style.transform = `translate3d(${pointerX}px, ${pointerY - 22}px, 0)`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += 1;
        if (points[i].age > 18) {
          points.splice(i, 1);
        }
      }

      if (points.length > 1) {
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const alpha = Math.max(0, (1 - p1.age / 18) * 0.25);
          ctx.strokeStyle = `rgba(37, 43, 39, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />
      <div
        ref={pencilRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-50 transition-opacity duration-100"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[var(--graphite)]" fill="none">
          <path
            d="M3 21 L5.5 14 L16.5 3 L21 7.5 L10 18.5 Z"
            fill="var(--paper-card)"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M14 5.5 L18.5 10" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
    </>
  );
}
