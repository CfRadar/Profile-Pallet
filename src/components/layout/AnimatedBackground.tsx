import { useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  vx: number;
  vy: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const maxStars = isMobile ? 38 : 75;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const stars: Star[] = Array.from({ length: maxStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.2,
      alpha: 0.15 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.08,
      vy: -0.04 - Math.random() * 0.12,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.008 + Math.random() * 0.015,
    }));

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        if (animate) {
          s.x += s.vx;
          s.y += s.vy;
          s.twinklePhase += s.twinkleSpeed;
          if (s.y < -4) s.y = height + 4;
          if (s.x < -4) s.x = width + 4;
          if (s.x > width + 4) s.x = -4;
        }
        const opacity = s.alpha * (0.65 + 0.35 * Math.sin(s.twinklePhase));
        ctx.fillStyle = `rgba(226, 224, 255, ${opacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawFrame(false);
      window.addEventListener("resize", () => {
        resize();
        drawFrame(false);
      });
      return;
    }

    let rafId = 0;
    let isRunning = document.visibilityState === "visible";

    const loop = () => {
      if (!isRunning) return;
      drawFrame(true);
      rafId = requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        isRunning = false;
        cancelAnimationFrame(rafId);
      } else {
        if (!isRunning) {
          isRunning = true;
          rafId = requestAnimationFrame(loop);
        }
      }
    };

    const handleResize = () => {
      resize();
      if (!isRunning) drawFrame(false);
    };

    if (isRunning) {
      rafId = requestAnimationFrame(loop);
    } else {
      drawFrame(false);
    }

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", handleResize);

    return () => {
      isRunning = false;
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060a]"
    >
      {/* Subtle low-contrast ambient radial glows */}
      <div
        className="absolute -top-1/4 left-1/4 h-[520px] w-[520px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.28) 0%, rgba(139, 92, 246, 0) 70%)",
        }}
      />
      <div
        className="absolute -bottom-1/4 right-1/6 h-[460px] w-[460px] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(99, 102, 241, 0) 70%)",
        }}
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
