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

/** Thin lit edge along a ridge: the sunlit crest line. */
export function crest(points: [number, number][]) {
  return `M${points.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}`;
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

/** A jagged cave mouth: a full-bleed rock frame with an irregular opening (even-odd fill). */
export function cavePath(seed: number) {
  const r = rng(seed);
  const cx = 820;
  const cy = 470;
  const steps = 120;
  const pts: string[] = [];
  let wobble = 0;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    wobble = wobble * 0.72 + (r() - 0.5) * 0.12;
    const overhang = Math.sin(a) < 0 && Math.cos(a) > 0 ? 0.86 : 1;
    const rx = 720 * (1 + wobble) * overhang;
    const ry = 440 * (1 + wobble * 1.4) * overhang;
    pts.push(`${f(cx + Math.cos(a) * rx)} ${f(cy + Math.sin(a) * ry)}`);
  }
  return `M-900 -900H${W + 900}V${H + 900}H-900Z M${pts.join("L")}Z`;
}

/** Bushy ground line for the foreground. */
export function groundPath(seed: number) {
  const r = rng(seed);
  const pts: [number, number][] = [];
  for (let x = -60; x <= W + 60; x += 9) {
    const bush = Math.abs(Math.sin(x * 0.045 + r())) * 18 + r() * 14;
    pts.push([x, 690 - bush]);
  }
  return areaPath(pts, H + 900);
}

/** A standing figure seen from behind, hands in pockets. Feet at (0, 0), ~118 units tall. */
export const FIGURE =
  "M0 -118a9.5 9.5 0 1 1 0 19a9.5 9.5 0 1 1 0-19Z" +
  "M-8 -98C-15 -97-19.5-94-20.5-87L-23-60C-23.4-56.6-21.6-54.4-18.6-54L-16.4-50-14.8-27-13.6 0H-4.2L-2.6-27-0.6-46H0.6L2.6-27 4.2 0H13.6L14.8-27 16.4-50 18.6-54C21.6-54.4 23.4-56.6 23-60L20.5-87C19.5-94 15-97 8-98Z";
