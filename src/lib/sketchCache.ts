import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import { createRng, hashSeed } from "@/lib/seed";

export interface SketchBoxPaths {
  paperPath: string;
  strokePrimary: string;
  strokeSecondary: string;
  fillPaths: string[];
}

const generator = rough.generator();
const pathCache = new Map<string, SketchBoxPaths>();
const MAX_CACHE = 400;

function setCache(key: string, value: SketchBoxPaths) {
  if (pathCache.size >= MAX_CACHE) {
    const firstKey = pathCache.keys().next().value;
    if (firstKey !== undefined) pathCache.delete(firstKey);
  }
  pathCache.set(key, value);
}

function drawableToPaths(drawable: ReturnType<typeof generator.rectangle>): string[] {
  const opsList = generator.toPaths(drawable);
  return opsList.map((op) => op.d).filter(Boolean);
}

function buildIrregularPolygon(
  width: number,
  height: number,
  seed: number,
  edge: "cut" | "torn",
): [number, number][] {
  const rng = createRng(seed);
  const pad = 3;
  const x0 = pad;
  const y0 = pad;
  const x1 = Math.max(pad + 4, width - pad);
  const y1 = Math.max(pad + 4, height - pad);

  if (edge === "cut") {
    const j = () => (rng() - 0.5) * 2.4;
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2;
    return [
      [x0 + j(), y0 + j()],
      [mx + j(), y0 + j() * 0.6],
      [x1 + j(), y0 + j()],
      [x1 + j() * 0.6, my + j()],
      [x1 + j(), y1 + j()],
      [mx + j(), y1 + j() * 0.6],
      [x0 + j(), y1 + j()],
      [x0 + j() * 0.6, my + j()],
    ];
  }

  // Torn edge: finer irregular notches along top and bottom/sides
  const pts: [number, number][] = [];
  const stepX = Math.max(14, (x1 - x0) / 14);
  const stepY = Math.max(14, (y1 - y0) / 10);

  for (let x = x0; x < x1; x += stepX) {
    pts.push([x, y0 + (rng() - 0.5) * 3.8]);
  }
  for (let y = y0; y < y1; y += stepY) {
    pts.push([x1 + (rng() - 0.5) * 3.8, y]);
  }
  for (let x = x1; x > x0; x -= stepX) {
    pts.push([x, y1 + (rng() - 0.5) * 4.2]);
  }
  for (let y = y1; y > y0; y -= stepY) {
    pts.push([x0 + (rng() - 0.5) * 3.8, y]);
  }
  return pts;
}

export function getSketchBoxPaths(params: {
  seed: string | number;
  width: number;
  height: number;
  roughness: number;
  strokeWidth: number;
  fill: "none" | "hatch" | "cross-hatch" | "solid-paper";
  hatchAngle: number;
  hatchGap: number;
  edge: "cut" | "torn" | "none";
}): SketchBoxPaths {
  const w = Math.max(24, Math.round(params.width));
  const h = Math.max(24, Math.round(params.height));
  const numSeed = hashSeed(params.seed);

  const key = `${numSeed}|${w}|${h}|${params.roughness}|${params.strokeWidth}|${params.fill}|${params.hatchAngle}|${params.hatchGap}|${params.edge}`;
  const cached = pathCache.get(key);
  if (cached) return cached;

  const polygonPts =
    params.edge === "none"
      ? ([
          [3, 3],
          [w - 3, 3],
          [w - 3, h - 3],
          [3, h - 3],
        ] as [number, number][])
      : buildIrregularPolygon(w, h, numSeed, params.edge);

  const paperPath =
    polygonPts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") +
    " Z";

  let strokePrimary = "";
  let strokeSecondary = "";
  let fillPaths: string[] = [];

  if (params.edge !== "none") {
    const baseOpts: Options = {
      seed: numSeed,
      roughness: params.roughness,
      strokeWidth: params.strokeWidth,
      bowing: 1.1,
      disableMultiStroke: true,
    };
    const secondaryOpts: Options = {
      seed: numSeed + 97,
      roughness: params.roughness * 1.15,
      strokeWidth: Math.max(0.9, params.strokeWidth * 0.72),
      bowing: 1.3,
      disableMultiStroke: true,
    };

    const primaryDrawable = generator.polygon(polygonPts, baseOpts);
    const secondaryDrawable = generator.polygon(polygonPts, secondaryOpts);
    strokePrimary = drawableToPaths(primaryDrawable).join(" ");
    strokeSecondary = drawableToPaths(secondaryDrawable).join(" ");
  }

  if (params.fill === "hatch" || params.fill === "cross-hatch") {
    const fillDrawable = generator.polygon(polygonPts, {
      seed: numSeed + 313,
      roughness: params.roughness * 0.85,
      fill: "#000",
      stroke: "none",
      fillStyle: params.fill === "cross-hatch" ? "cross-hatch" : "hachure",
      hachureAngle: params.hatchAngle,
      hachureGap: params.hatchGap,
      fillWeight: 1.1,
    });
    const allPaths = drawableToPaths(fillDrawable);
    fillPaths = allPaths.slice(0, allPaths.length);
  }

  const result: SketchBoxPaths = {
    paperPath,
    strokePrimary,
    strokeSecondary,
    fillPaths,
  };
  setCache(key, result);
  return result;
}

const lineCache = new Map<string, string[]>();

export function getSketchLinePaths(
  seed: string | number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  roughness = 1.4,
): string[] {
  const numSeed = hashSeed(seed);
  const key = `line|${numSeed}|${x1}|${y1}|${x2}|${y2}|${roughness}`;
  const cached = lineCache.get(key);
  if (cached) return cached;

  const drawable = generator.line(x1, y1, x2, y2, {
    seed: numSeed,
    roughness,
    bowing: 1.2,
    disableMultiStroke: true,
  });
  const paths = drawableToPaths(drawable);
  lineCache.set(key, paths);
  return paths;
}

export function getSketchEllipsePaths(
  seed: string | number,
  cx: number,
  cy: number,
  w: number,
  h: number,
  roughness = 1.6,
): string[] {
  const numSeed = hashSeed(seed);
  const key = `ellipse|${numSeed}|${cx}|${cy}|${w}|${h}|${roughness}`;
  const cached = lineCache.get(key);
  if (cached) return cached;

  const drawable = generator.ellipse(cx, cy, w, h, {
    seed: numSeed,
    roughness,
    bowing: 1.4,
  });
  const paths = drawableToPaths(drawable);
  lineCache.set(key, paths);
  return paths;
}
