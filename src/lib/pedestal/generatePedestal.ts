import type { YearKey } from "@/types/profile";
import { PEDESTAL_RANK_CONFIG } from "@/components/effects/effectConfig";
import { type PedestalPalette } from "@/components/podium/pedestalThemes";

export interface FacetPath {
  d: string;
  tone: "lit" | "mid" | "shadow" | "deep" | "slabTop";
  rimEdge?: string;
  hatchLines?: string[];
}

export interface ShardGroup {
  id: string;
  cx: number;
  cy: number;
  facets: FacetPath[];
  outline: string;
  floatAmp: number;
  floatDur: number;
  floatPhase: number;
}

export interface FissurePath {
  d: string;
  width: number;
}

export interface ElementAttachment {
  id: string;
  outerD: string;
  midD: string;
  coreD?: string;
  kind: "flame" | "coil" | "bolt" | "coral";
}

export interface GeneratedPedestal {
  year: YearKey;
  rank: 1 | 2 | 3;
  viewBox: string;
  totalPathCount: number;
  groundShadow: string[];
  baseFacets: FacetPath[];
  baseOutline: string;
  baseFissures: FissurePath[];
  midFacets: FacetPath[];
  midOutline: string;
  midFissures: FissurePath[];
  slabFacets: FacetPath[];
  slabOutline: string;
  sigilOuter: string;
  sigilInner: string;
  sigilTicks: string[];
  streamOuter: string;
  streamMid: string;
  streamCore: string;
  shards: ShardGroup[];
  attachments: ElementAttachment[];
  mistEllipses: { cx: number; cy: number; rx: number; ry: number }[];
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seedStr: string) {
  let state = hashSeed(seedStr) || 1;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function f(n: number): string {
  return n.toFixed(1);
}

function polyPath(pts: [number, number][]): string {
  return (
    pts
      .map(([x, y], i) => `${i === 0 ? "M" : "L"}${f(x)} ${f(y)}`)
      .join(" ") + " Z"
  );
}

/** Determine cel-shade tone from polygon centroid & normal relative to upper-left light (-0.65, -0.76). */
function toneFromPts(pts: [number, number][], centerX = 120): FacetPath["tone"] {
  let sx = 0;
  let sy = 0;
  for (const [x, y] of pts) {
    sx += x;
    sy += y;
  }
  const cx = sx / pts.length;
  const dx = cx - centerX;
  if (dx < -18) return "lit";
  if (dx < 8) return "mid";
  if (dx < 30) return "shadow";
  return "deep";
}

function makeHatchLines(pts: [number, number][], step = 6, maxLines = 4): string[] {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y] of pts) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const w = Math.max(6, (maxX - minX) * 0.48);
  const h = Math.max(6, (maxY - minY) * 0.45);
  const lines: string[] = [];
  const count = Math.min(maxLines, Math.max(2, Math.floor(w / step)));
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const x0 = cx - w * 0.45 + t * w * 0.9;
    const y0 = cy - h * 0.32;
    const x1 = x0 - h * 0.35;
    const y1 = cy + h * 0.32;
    lines.push(`M${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)}`);
  }
  return lines;
}

function buildClusterFacets(
  cx: number,
  topY: number,
  botY: number,
  topHalfW: number,
  botHalfW: number,
  rng: () => number,
  isBase: boolean,
): { facets: FacetPath[]; outline: string; fissures: FissurePath[] } {
  const j = (amp: number) => (rng() - 0.5) * amp;

  const tl: [number, number] = [cx - topHalfW + j(6), topY + j(4)];
  const tc: [number, number] = [cx + j(8), topY - (isBase ? 4 : 6) + j(4)];
  const tr: [number, number] = [cx + topHalfW + j(6), topY + j(4)];

  const midY = topY + (botY - topY) * (isBase ? 0.46 : 0.52);
  const mlOuter: [number, number] = [cx - botHalfW - (isBase ? 8 : 4) + j(6), midY + j(6)];
  const mlInner: [number, number] = [cx - topHalfW * 0.42 + j(6), midY + 4 + j(5)];
  const mc: [number, number] = [cx + 2 + j(6), midY + 6 + j(5)];
  const mrInner: [number, number] = [cx + topHalfW * 0.45 + j(6), midY + 3 + j(5)];
  const mrOuter: [number, number] = [cx + botHalfW + (isBase ? 8 : 4) + j(6), midY + j(6)];

  const bl: [number, number] = [cx - botHalfW + j(6), botY - 4 + j(4)];
  const bcLeft: [number, number] = [cx - botHalfW * 0.32 + j(6), botY + j(4)];
  const bcRight: [number, number] = [cx + botHalfW * 0.34 + j(6), botY + j(4)];
  const br: [number, number] = [cx + botHalfW + j(6), botY - 5 + j(4)];

  const rawPolys: [number, number][][] = isBase
    ? [
        [tl, tc, mlInner, mlOuter],
        [tc, mrInner, mc, mlInner],
        [tc, tr, mrOuter, mrInner],
        [mlOuter, mlInner, bcLeft, bl],
        [mlInner, mc, bcRight, bcLeft],
        [mc, mrInner, br, bcRight],
        [mrInner, mrOuter, br],
      ]
    : [
        [tl, tc, mlInner, mlOuter],
        [tc, tr, mrOuter, mc, mlInner],
        [mlOuter, mlInner, mc, [cx, botY]],
        [mc, mrOuter, [cx, botY]],
      ];

  const facets: FacetPath[] = rawPolys.map((pts, idx) => {
    const tone = toneFromPts(pts, cx);
    const rimEdge =
      idx === 0 || idx === 1
        ? `M${f(pts[0][0])} ${f(pts[0][1])} L${f(pts[1][0])} ${f(pts[1][1])}`
        : undefined;
    const hatchLines =
      tone === "shadow" || tone === "deep" ? makeHatchLines(pts, 7, 3) : undefined;
    return { d: polyPath(pts), tone, rimEdge, hatchLines };
  });

  const outline = isBase
    ? polyPath([tl, tc, tr, mrOuter, br, bcRight, bcLeft, bl, mlOuter])
    : polyPath([tl, tc, tr, mrOuter, [cx, botY], mlOuter]);

  const fissures: FissurePath[] = isBase
    ? [
        {
          d: `M${f(tc[0])} ${f(tc[1] + 2)} L${f(mlInner[0])} ${f(mlInner[1])} L${f(bcLeft[0])} ${f(bcLeft[1] - 4)}`,
          width: 2.2,
        },
        {
          d: `M${f(mc[0])} ${f(mc[1])} L${f(mrInner[0])} ${f(mrInner[1])} L${f(br[0] - 8)} ${f(br[1] - 6)}`,
          width: 1.6,
        },
      ]
    : [
        {
          d: `M${f(tc[0] - 4)} ${f(tc[1] + 4)} L${f(mc[0])} ${f(mc[1])} L${f(cx)} ${f(botY - 6)}`,
          width: 1.9,
        },
      ];

  return { facets, outline, fissures };
}

function buildTopSlab(
  cx: number,
  topY: number,
  halfW: number,
  rng: () => number,
): { facets: FacetPath[]; outline: string } {
  const j = (amp: number) => (rng() - 0.5) * amp;
  const deckH = 18;
  const bevelH = 22;

  const pL: [number, number] = [cx - halfW, topY + deckH * 0.5 + j(2)];
  const pTL: [number, number] = [cx - halfW * 0.62, topY + j(2)];
  const pTR: [number, number] = [cx + halfW * 0.62, topY + j(2)];
  const pR: [number, number] = [cx + halfW, topY + deckH * 0.5 + j(2)];
  const pBR: [number, number] = [cx + halfW * 0.64, topY + deckH + j(2)];
  const pBL: [number, number] = [cx - halfW * 0.64, topY + deckH + j(2)];

  const uL: [number, number] = [cx - halfW * 0.72, topY + deckH + bevelH * 0.7];
  const uC: [number, number] = [cx + j(4), topY + deckH + bevelH];
  const uR: [number, number] = [cx + halfW * 0.72, topY + deckH + bevelH * 0.7];

  const facets: FacetPath[] = [
    {
      d: polyPath([pL, pTL, pTR, pR, pBR, pBL]),
      tone: "slabTop",
      rimEdge: `M${f(pL[0])} ${f(pL[1])} L${f(pTL[0])} ${f(pTL[1])} L${f(pTR[0])} ${f(pTR[1])}`,
    },
    {
      d: polyPath([pL, pBL, uL]),
      tone: "lit",
      rimEdge: `M${f(pL[0])} ${f(pL[1])} L${f(uL[0])} ${f(uL[1])}`,
    },
    {
      d: polyPath([pBL, pBR, uC, uL]),
      tone: "mid",
    },
    {
      d: polyPath([pBR, pR, uR, uC]),
      tone: "deep",
      hatchLines: makeHatchLines([pBR, pR, uR, uC], 7, 3),
    },
  ];

  const outline = polyPath([pL, pTL, pTR, pR, uR, uC, uL]);
  return { facets, outline };
}

function buildShards(
  count: number,
  rng: () => number,
  seedPrefix: string,
): ShardGroup[] {
  const slots: [number, number, number][] = [
    [34, 134, 1.0],
    [206, 128, 1.05],
    [26, 92, 0.85],
    [214, 96, 0.9],
    [48, 174, 0.92],
    [194, 172, 0.95],
    [18, 152, 0.75],
    [222, 150, 0.78],
    [58, 108, 0.8],
  ];

  const shards: ShardGroup[] = [];
  for (let i = 0; i < Math.min(count, slots.length); i++) {
    const [bx, by, scale] = slots[i];
    const cx = bx + (rng() - 0.5) * 8;
    const cy = by + (rng() - 0.5) * 8;
    const h = (11 + rng() * 7) * scale;
    const w = (6 + rng() * 4) * scale;

    const top: [number, number] = [cx + (rng() - 0.5) * 3, cy - h];
    const left: [number, number] = [cx - w, cy + (rng() - 0.5) * 4];
    const mid: [number, number] = [cx + (rng() - 0.5) * 3, cy + 2];
    const right: [number, number] = [cx + w, cy + (rng() - 0.5) * 4];
    const bot: [number, number] = [cx + (rng() - 0.5) * 3, cy + h * 0.75];

    const facets: FacetPath[] = [
      {
        d: polyPath([top, mid, left]),
        tone: "lit",
        rimEdge: `M${f(left[0])} ${f(left[1])} L${f(top[0])} ${f(top[1])}`,
      },
      {
        d: polyPath([top, right, mid]),
        tone: "shadow",
      },
      {
        d: polyPath([left, mid, right, bot]),
        tone: "deep",
      },
    ];

    shards.push({
      id: `${seedPrefix}-shard-${i}`,
      cx,
      cy,
      facets,
      outline: polyPath([top, right, bot, left]),
      floatAmp: 3 + (i % 3) * 1.5,
      floatDur: 2.6 + (i % 4) * 0.5,
      floatPhase: i * 0.65,
    });
  }
  return shards;
}

function buildAttachments(
  year: YearKey,
  count: number,
  rng: () => number,
): ElementAttachment[] {
  const items: ElementAttachment[] = [];

  if (year === "1st") {
    // Cel-shaded Flame Tongues rising around top slab & gap
    const flameAnchors: [number, number, number][] = [
      [56, 74, 1.0],
      [184, 72, 1.05],
      [120, 102, 0.9],
    ];
    for (let i = 0; i < Math.min(count, flameAnchors.length); i++) {
      const [ax, ay, sc] = flameAnchors[i];
      const h = 34 * sc + rng() * 6;
      const w = 13 * sc;
      const tipX = ax + (i === 0 ? -6 : i === 1 ? 6 : 0);
      const outerD = `M${f(ax - w)} ${f(ay)} Q${f(ax - w * 1.2)} ${f(ay - h * 0.55)} ${f(tipX)} ${f(ay - h)} Q${f(ax + w * 1.1)} ${f(ay - h * 0.45)} ${f(ax + w)} ${f(ay)} Z`;
      const midD = `M${f(ax - w * 0.65)} ${f(ay)} Q${f(ax - w * 0.7)} ${f(ay - h * 0.45)} ${f(tipX)} ${f(ay - h * 0.76)} Q${f(ax + w * 0.65)} ${f(ay - h * 0.4)} ${f(ax + w * 0.65)} ${f(ay)} Z`;
      const coreD = `M${f(ax - w * 0.32)} ${f(ay - 1)} Q${f(ax)} ${f(ay - h * 0.42)} ${f(tipX)} ${f(ay - h * 0.48)} Q${f(ax + w * 0.32)} ${f(ay - h * 0.25)} ${f(ax + w * 0.32)} ${f(ay - 1)} Z`;
      items.push({ id: `flame-${i}`, outerD, midD, coreD, kind: "flame" });
    }
  } else if (year === "2nd") {
    // Serpentine coiling water ribbons winding around the column
    const coilSpecs: { y0: number; y1: number; dir: 1 | -1 }[] = [
      { y0: 196, y1: 112, dir: 1 },
      { y0: 168, y1: 86, dir: -1 },
      { y0: 214, y1: 142, dir: 1 },
    ];
    for (let i = 0; i < Math.min(count, coilSpecs.length); i++) {
      const { y0, y1, dir } = coilSpecs[i];
      const xm = 120 + dir * 68;
      const xo = 120 - dir * 56;
      const ym = (y0 + y1) / 2;
      const outerD = `M${f(120 - dir * 42)} ${f(y0)} C${f(xm)} ${f(y0 - 12)}, ${f(xm + dir * 10)} ${f(ym + 10)}, ${f(120)} ${f(ym)} C${f(xo - dir * 12)} ${f(ym - 12)}, ${f(xo)} ${f(y1 + 10)}, ${f(120 + dir * 40)} ${f(y1)}`;
      const midD = outerD;
      items.push({ id: `coil-${i}`, outerD, midD, kind: "coil" });
    }
    // Stylized coral/crystal antlers on base flanks
    items.push({
      id: "coral-left",
      outerD: "M52 192 Q36 172 30 156 M42 178 Q24 176 18 164",
      midD: "M52 192 Q36 172 30 156",
      kind: "coral",
    });
    items.push({
      id: "coral-right",
      outerD: "M188 190 Q204 170 210 154 M198 176 Q216 174 222 162",
      midD: "M188 190 Q204 170 210 154",
      kind: "coral",
    });
  } else {
    // Black Lightning: jagged angular bolts arcing between shards, mid, and slab
    const boltPaths = [
      "M44 82 L64 104 L52 114 L76 142 L62 152 L84 178",
      "M196 80 L176 102 L188 114 L164 140 L178 150 L156 176",
      "M120 88 L108 106 L128 118 L112 138 L130 148 L118 168",
    ];
    for (let i = 0; i < Math.min(count, boltPaths.length); i++) {
      items.push({
        id: `bolt-${i}`,
        outerD: boltPaths[i],
        midD: boltPaths[i],
        coreD: boltPaths[i],
        kind: "bolt",
      });
    }
  }

  return items;
}

const pedestalCache = new Map<string, GeneratedPedestal>();

export function generatePedestal(
  year: YearKey,
  rank: 1 | 2 | 3,
  compact = false,
): GeneratedPedestal {
  const cacheKey = `${year}-${rank}-${compact ? "m" : "d"}`;
  const cached = pedestalCache.get(cacheKey);
  if (cached) return cached;

  const rng = createRng(`pedestal-${cacheKey}`);
  const cfg = PEDESTAL_RANK_CONFIG[rank];

  const base = buildClusterFacets(120, 166, 236, 52, 76, rng, true);
  const mid = buildClusterFacets(120, 108, 152, 42, 46, rng, false);
  const slab = buildTopSlab(120, 52, 78, rng);

  // Engraved sigil ring ticks
  const sigilTicks: string[] = [];
  const tickCount = 12;
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2;
    const x1 = 120 + Math.cos(a) * 52;
    const y1 = 61 + Math.sin(a) * 8.5;
    const x2 = 120 + Math.cos(a) * 62;
    const y2 = 61 + Math.sin(a) * 10.5;
    sigilTicks.push(`M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`);
  }

  const shardCount = compact ? cfg.shardsCompact : cfg.shardsDesktop;
  const shards = buildShards(shardCount, rng, cacheKey);
  const attachments = buildAttachments(year, cfg.elementCount, rng);

  const groundShadow = [
    "M34 244 Q120 256 206 244 Q120 234 34 244 Z",
    "M50 245 Q120 252 190 245",
    "M66 248 Q120 253 174 248",
  ];

  const mistEllipses =
    year === "1st"
      ? []
      : [
          { cx: 84, cy: 234, rx: 38, ry: 11 },
          { cx: 156, cy: 234, rx: 38, ry: 11 },
          { cx: 120, cy: 238, rx: 58, ry: 12 },
        ];

  const result: GeneratedPedestal = {
    year,
    rank,
    viewBox: "0 0 240 270",
    totalPathCount:
      groundShadow.length +
      base.facets.length * 2 +
      base.fissures.length +
      mid.facets.length * 2 +
      mid.fissures.length +
      slab.facets.length * 2 +
      sigilTicks.length +
      5 +
      shards.length * 5 +
      attachments.length * 3,
    groundShadow,
    baseFacets: base.facets,
    baseOutline: base.outline,
    baseFissures: base.fissures,
    midFacets: mid.facets,
    midOutline: mid.outline,
    midFissures: mid.fissures,
    slabFacets: slab.facets,
    slabOutline: slab.outline,
    sigilOuter: "M54 61 A66 11 0 1 0 186 61 A66 11 0 1 0 54 61 Z",
    sigilInner: "M66 61 A54 8.5 0 1 0 174 61 A54 8.5 0 1 0 66 61 Z",
    sigilTicks,
    streamOuter: "M120 88 C108 112, 132 138, 120 174",
    streamMid: "M120 88 C113 114, 127 136, 120 174",
    streamCore: "M120 90 C117 115, 123 136, 120 172",
    shards,
    attachments,
    mistEllipses,
  };

  pedestalCache.set(cacheKey, result);
  return result;
}

export function getToneColor(
  palette: PedestalPalette,
  tone: FacetPath["tone"],
): string {
  switch (tone) {
    case "lit":
      return palette.rockLit;
    case "mid":
      return palette.rockMid;
    case "shadow":
      return palette.rockShadow;
    case "deep":
      return palette.rockDeep;
    case "slabTop":
      return palette.slabTop;
  }
}
