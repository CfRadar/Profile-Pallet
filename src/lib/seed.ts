export function hashSeed(input: string | number): number {
  if (typeof input === "number") {
    return Math.abs(Math.floor(input)) || 1;
  }
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 1;
}

export function createRng(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededTilt(id: string | number, maxDeg = 1.4): number {
  const rng = createRng(hashSeed(id));
  return Number(((rng() * 2 - 1) * maxDeg).toFixed(2));
}
