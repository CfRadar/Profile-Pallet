import fs from "node:fs";
import path from "node:path";

const cssPath = path.resolve(import.meta.dirname, "../src/index.css");
const css = fs.readFileSync(cssPath, "utf8");

function extractHexTokens(source: string): Record<string, string> {
  const tokens: Record<string, string> = {};
  const regex = /--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(source)) !== null) {
    tokens[match[1]] = match[2];
  }
  return tokens;
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

const t = extractHexTokens(css);

interface CheckPair {
  label: string;
  fg: string;
  bg: string;
  minRatio: number;
}

const checks: CheckPair[] = [
  { label: "Primary text on paper-card", fg: t["graphite"], bg: t["paper-card"], minRatio: 7.0 },
  { label: "Secondary text on paper-card", fg: t["graphite-soft"], bg: t["paper-card"], minRatio: 7.0 },
  { label: "Primary text on paper-card-alt", fg: t["graphite"], bg: t["paper-card-alt"], minRatio: 7.0 },
  { label: "Secondary text on paper-card-alt", fg: t["graphite-soft"], bg: t["paper-card-alt"], minRatio: 7.0 },
  { label: "Primary text on paper", fg: t["graphite"], bg: t["paper"], minRatio: 7.0 },
  { label: "Primary text on 1st year accent-soft", fg: t["graphite"], bg: "#ffd2b0", minRatio: 7.0 },
  { label: "Primary text on 2nd year accent-soft", fg: t["graphite"], bg: "#bfe0fa", minRatio: 7.0 },
  { label: "Primary text on 3rd year accent-soft", fg: t["graphite"], bg: "#d6d3ee", minRatio: 7.0 },
  { label: "Dark blue text on paper-card", fg: t["text-blue"], bg: t["paper-card"], minRatio: 4.5 },
  { label: "Dark pink text on paper-card", fg: t["text-pink"], bg: t["paper-card"], minRatio: 4.5 },
  { label: "Dark violet text on paper-card", fg: t["text-violet"], bg: t["paper-card"], minRatio: 4.5 },
  { label: "Dark orange text on paper-card", fg: t["text-orange"], bg: t["paper-card"], minRatio: 4.5 },
  { label: "Dark red text on paper-card", fg: t["text-red"], bg: t["paper-card"], minRatio: 4.5 },
];

let failed = false;
for (const c of checks) {
  if (!c.fg || !c.bg) {
    console.error(`FAIL: Missing token for "${c.label}"`);
    failed = true;
    continue;
  }
  const ratio = contrastRatio(c.fg, c.bg);
  const ok = ratio >= c.minRatio;
  console.log(
    `${ok ? "PASS" : "FAIL"} | ${c.label}: ${ratio.toFixed(2)}:1 (min ${c.minRatio}:1)`,
  );
  if (!ok) failed = true;
}

if (failed) {
  process.exit(1);
}
console.log("All contrast checks passed!");
