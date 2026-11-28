/**
 * Deterministic, seeded generators for the parallax landscape.
 * Everything renders identically on server and client, so there is no hydration mismatch.
 * All coordinates live in a 1600 × 900 viewBox.
 */
export const W = 1600;
export const H = 900;

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => Math.round(n * 10) / 10;

type Peak = { x: number; h: number; w: number };

/** Midpoint-displacement ridge, shaped by gaussian peaks. Returns [x, y] points. */
export function ridge(opts: { seed: number; base: number; amp: number; rough?: number; depth?: number; peaks?: Peak[]; from?: number; to?: number }) {
  const { seed, base, amp, rough = 0.52, depth = 8, peaks = [], from = -40, to = W + 40 } = opts;
  const r = rng(seed);
  const n = 2 ** depth;
  const ys = new Array<number>(n + 1);
  ys[0] = (r() - 0.5) * amp;
  ys[n] = (r() - 0.5) * amp;
  let step = n;
  let scale = amp;
  while (step > 1) {
    const half = step / 2;
    for (let i = half; i < n; i += step) ys[i] = (ys[i - half] + ys[i + half]) / 2 + (r() - 0.5) * scale;
    scale *= rough;
    step = half;
  }
  return ys.map((y, i) => {
    const x = from + (i / n) * (to - from);
    const lift = peaks.reduce((sum, p) => sum + p.h * Math.exp(-((x - p.x) ** 2) / (2 * p.w * p.w)), 0);
    return [x, base + y - lift] as [number, number];
  });
}

export function areaPath(points: [number, number][], bottom = H + 400) {
  const first = points[0];
  const last = points[points.length - 1];
  return `M${f(first[0])} ${bottom}L${points.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}L${f(last[0])} ${bottom}Z`;
}

/** Snow caps: region between the ridge and a jagged snow line, only on the high ground. */
export function snowPath(points: [number, number][], seed: number, line: number) {
  const r = rng(seed);
  let drift = 0;
  const lower = points.map(([x, y]) => {
    const height = Math.max(0, line - y);
    drift = drift * 0.6 + (r() - 0.5) * 18;
    const spike = r() > 0.9 ? r() * height * 0.35 : 0;
    const depth = height * 0.16 + drift + spike;
    return [x, y + Math.max(1, depth)] as [number, number];
  });
  // Soften the snow line so couloirs read as tongues of snow, not needles.
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 1; i < lower.length - 1; i++) {
      const lo = Math.max(points[i][1] + 1, (lower[i - 1][1] + lower[i][1] * 2 + lower[i + 1][1]) / 4);
      lower[i] = [lower[i][0], lo];
    }
  }
  const top = points.map(([x, y]) => `${f(x)} ${f(y)}`).join("L");
  const bottom = lower.reverse().map(([x, y]) => `${f(x)} ${f(y)}`).join("L");
  return `M${top}L${bottom}Z`;
}

/**
 * Faceted shadow planes: from every local summit, the slope on the far side of the light
 * falls into shadow. Gives illustrated mountains their sculpted, rocky look.
 */
export function facets(points: [number, number][], seed: number, opts: { window?: number; drop?: number } = {}) {
  const r = rng(seed);
  const win = opts.window ?? 5;
  const drop = opts.drop ?? 420;
  let d = "";
  for (let i = win; i < points.length - win; i++) {
    const y = points[i][1];
    let summit = true;
    for (let k = i - win; k <= i + win; k++) if (points[k][1] < y) { summit = false; break; }
    if (!summit) continue;
    let j = i + 1;
    while (j < points.length - 1 && points[j + 1][1] >= points[j][1] - 2) j++;
    const [sx, sy] = points[i];
    const [vx, vy] = points[j];
    const lean = 0.15 + r() * 0.3;
    const ridgeSeg = points.slice(i, j + 1).map(([x, yy]) => `${f(x)} ${f(yy)}`).join("L");
    d += `M${ridgeSeg}L${f(vx + (vy - sy) * 0.1)} ${f(vy + drop * 0.6)}L${f(sx + drop * lean)} ${f(sy + drop)}Z`;
  }
  return d;
}

/** Pine-tree silhouettes standing on a ridge. */
export function treeLine(points: [number, number][], seed: number, opts: { min: number; max: number; density: number }) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < points.length; i++) {
    if (r() > opts.density) continue;
    const [x, y] = points[i];
    const h = opts.min + r() * (opts.max - opts.min);
    const w = h * (0.22 + r() * 0.08);
    const tiers = 3 + Math.floor(r() * 2);
    for (let t = 0; t < tiers; t++) {
      const ty = y - (h * t) / (tiers + 0.6);
      const tw = w * (1 - t / (tiers + 1));
      d += `M${f(x - tw)} ${f(ty)}L${f(x)} ${f(ty - h / tiers - h * 0.18)}L${f(x + tw)} ${f(ty)}Z`;
    }
    d += `M${f(x - w * 0.12)} ${f(y + 4)}h${f(w * 0.24)}v-${f(h * 0.2)}h-${f(w * 0.24)}Z`;
  }
  return d;
}
