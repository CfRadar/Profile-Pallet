import { useEffect, useRef } from "react";
import type { YearKey } from "@/types/profile";
import { PEDESTAL_RANK_CONFIG } from "@/components/effects/effectConfig";

interface OrbitCanvasProps {
  year: YearKey;
  rank: 1 | 2 | 3;
  isMobile: boolean;
  isCompact: boolean;
  paused: boolean;
  width: number;
  height: number;
}

const TRAIL_STEPS = 8;
const PARTICLE_STRIDE = 7; // x, y, vx, vy, life, maxLife, size

function buildGlyphAtlas(year: YearKey): HTMLCanvasElement {
  const size = 40;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const ctx = off.getContext("2d");
  if (!ctx) return off;

  const cx = size / 2;
  const cy = size / 2;

  if (year === "1st") {
    // Fire comet / glowing ember sprite
    const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, 16);
    grad.addColorStop(0, "#fff1a8");
    grad.addColorStop(0.35, "#ffc933");
    grad.addColorStop(0.7, "#ff7a1a");
    grad.addColorStop(1, "rgba(230, 59, 26, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff1a8";
    ctx.beginPath();
    ctx.moveTo(cx, cy - 9);
    ctx.quadraticCurveTo(cx + 7, cy, cx, cy + 7);
    ctx.quadraticCurveTo(cx - 7, cy, cx, cy - 9);
    ctx.fill();
  } else if (year === "2nd") {
    // Water orb / crest sprite
    const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 16);
    grad.addColorStop(0, "#eafcff");
    grad.addColorStop(0.45, "#7ff0f2");
    grad.addColorStop(0.78, "#3bd3e6");
    grad.addColorStop(1, "rgba(25, 158, 196, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#eafcff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 6.5, -Math.PI * 0.85, Math.PI * 0.35);
    ctx.stroke();
  } else {
    // Black Lightning bolt sprite with pale violet outer glow
    const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 16);
    grad.addColorStop(0, "rgba(239, 234, 255, 0.85)");
    grad.addColorStop(0.55, "rgba(185, 168, 255, 0.45)");
    grad.addColorStop(1, "rgba(116, 82, 230, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#efeaff";
    ctx.lineWidth = 3.2;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(cx + 3, cy - 11);
    ctx.lineTo(cx - 5, cy - 1);
    ctx.lineTo(cx + 1, cy + 1);
    ctx.lineTo(cx - 3, cy + 11);
    ctx.stroke();

    ctx.strokeStyle = "#07070b";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  return off;
}

export function OrbitCanvas({
  year,
  rank,
  isMobile,
  isCompact,
  paused,
  width,
  height,
}: OrbitCanvasProps) {
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);
  const atlasRef = useRef<{ year: YearKey; canvas: HTMLCanvasElement } | null>(null);

  useEffect(() => {
    const back = backRef.current;
    const front = frontRef.current;
    if (!back || !front || width <= 0 || height <= 0) return;

    const bCtx = back.getContext("2d");
    const fCtx = front.getContext("2d");
    if (!bCtx || !fCtx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.floor(width * dpr);
    const ph = Math.floor(height * dpr);

    if (back.width !== pw || back.height !== ph) {
      back.width = pw;
      back.height = ph;
      front.width = pw;
      front.height = ph;
    }
    bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!atlasRef.current || atlasRef.current.year !== year) {
      atlasRef.current = { year, canvas: buildGlyphAtlas(year) };
    }
    const atlas = atlasRef.current.canvas;

    const cfg = PEDESTAL_RANK_CONFIG[rank];
    const glyphCount = isCompact ? cfg.orbitGlyphsCompact : cfg.orbitGlyphsDesktop;
    const particleCount = isMobile ? cfg.particlesMobile : cfg.particlesDesktop;

    // Fixed-size typed-array particle pool
    const pool = new Float32Array(particleCount * PARTICLE_STRIDE);
    const resetParticle = (idx: number, randomLife: boolean) => {
      const base = idx * PARTICLE_STRIDE;
      pool[base + 0] = width * (0.2 + Math.random() * 0.6); // x
      pool[base + 1] = height * (randomLife ? 0.25 + Math.random() * 0.65 : 0.85); // y
      pool[base + 2] = (Math.random() - 0.5) * (year === "3rd" ? 28 : 14); // vx
      pool[base + 3] = -(18 + Math.random() * 26); // vy (upward)
      pool[base + 5] = 1.2 + Math.random() * 1.4; // maxLife
      pool[base + 4] = randomLife ? Math.random() * pool[base + 5] : 0; // life
      pool[base + 6] = 1.6 + Math.random() * 2.2; // size
    };

    for (let i = 0; i < particleCount; i++) {
      resetParticle(i, true);
    }

    const cx = width / 2;
    const cy = height * 0.36;
    const rx = width * 0.42 * cfg.orbitRadiusScale;
    const ry = rx * 0.35; // perspective squash ~0.35
    const omega = (Math.PI * 2) / cfg.orbitPeriodSec;

    const drawFrame = (tSec: number, dtSec: number) => {
      bCtx.clearRect(0, 0, width, height);
      fCtx.clearRect(0, 0, width, height);

      // 1. Ambient particles
      for (let i = 0; i < particleCount; i++) {
        const base = i * PARTICLE_STRIDE;
        if (dtSec > 0) {
          pool[base + 4] += dtSec;
          if (pool[base + 4] >= pool[base + 5]) {
            resetParticle(i, false);
          } else {
            const curl =
              year === "1st"
                ? Math.sin(tSec * 4 + i) * 14
                : year === "2nd"
                  ? Math.cos(tSec * 2.5 + i) * 10
                  : (Math.random() - 0.5) * 40;
            pool[base + 0] += (pool[base + 2] + curl) * dtSec;
            pool[base + 1] += pool[base + 3] * dtSec;
          }
        }

        const lifeRatio = 1 - pool[base + 4] / pool[base + 5];
        const alpha = Math.sin(lifeRatio * Math.PI) * 0.78 * cfg.glowIntensity;
        if (alpha <= 0.02) continue;

        const targetCtx = i % 2 === 0 ? fCtx : bCtx;
        const px = pool[base + 0];
        const py = pool[base + 1];
        const sz = pool[base + 6];

        targetCtx.save();
        targetCtx.globalAlpha = alpha;
        if (year === "1st") {
          targetCtx.fillStyle = lifeRatio > 0.5 ? "#ffc933" : "#ff7a1a";
          targetCtx.beginPath();
          targetCtx.arc(px, py, sz, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (year === "2nd") {
          targetCtx.strokeStyle = "#eafcff";
          targetCtx.fillStyle = "rgba(127, 240, 242, 0.35)";
          targetCtx.lineWidth = 1.1;
          targetCtx.beginPath();
          targetCtx.arc(px, py, sz * 1.15, 0, Math.PI * 2);
          targetCtx.fill();
          targetCtx.stroke();
        } else {
          targetCtx.strokeStyle = "#efeaff";
          targetCtx.lineWidth = 1.4;
          targetCtx.beginPath();
          targetCtx.moveTo(px, py);
          targetCtx.lineTo(px + (i % 2 === 0 ? 4 : -4), py - 6);
          targetCtx.stroke();
        }
        targetCtx.restore();
      }

      // 2. Orbiting elemental glyphs with 8-step trails
      for (let g = 0; g < glyphCount; g++) {
        const phase = (g / glyphCount) * Math.PI * 2;
        for (let step = TRAIL_STEPS - 1; step >= 0; step--) {
          const stepT = tSec - step * 0.045;
          const angle = phase + stepT * omega;
          const sinA = Math.sin(angle);
          const cosA = Math.cos(angle);
          const gx = cx + cosA * rx;
          const gy = cy + sinA * ry;

          // Depth: sinA in [-1, 1] -> -1 is back, +1 is front
          const depth01 = (sinA + 1) * 0.5;
          const depthScale = 0.72 + depth01 * 0.43;
          const trailFade = 1 - step / TRAIL_STEPS;
          const alpha =
            (0.45 + depth01 * 0.55) * trailFade * (step === 0 ? 1 : 0.45) * cfg.glowIntensity;
          const drawSize = 22 * depthScale * (1 - step * 0.07);

          const ctx = sinA < 0 ? bCtx : fCtx;
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.drawImage(
            atlas,
            gx - drawSize / 2,
            gy - drawSize / 2,
            drawSize,
            drawSize,
          );
          ctx.restore();
        }
      }
    };

    // Draw initial frame immediately
    drawFrame(0.6, 0);

    if (paused) return;

    let rafId = 0;
    let lastMs = performance.now();
    const startMs = lastMs;

    const tick = (nowMs: number) => {
      const dtSec = Math.min(0.05, (nowMs - lastMs) / 1000);
      lastMs = nowMs;
      drawFrame((nowMs - startMs) / 1000, dtSec);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [year, rank, isMobile, isCompact, paused, width, height]);

  return (
    <>
      <canvas
        ref={backRef}
        aria-hidden="true"
        style={{ width, height }}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto"
      />
      <canvas
        ref={frontRef}
        aria-hidden="true"
        style={{ width, height }}
        className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto"
      />
    </>
  );
}
