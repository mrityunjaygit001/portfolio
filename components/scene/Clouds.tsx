import { rng, W } from "@/lib/landscape";

type Props = {
  id: string;
  seed: number;
  count: number;
  /** Vertical band the clouds sit in, in viewBox units. */
  band: [number, number];
  size: [number, number];
  tint?: string;
  shade?: string;
  className?: string;
  opacity?: number;
};

/** Fluffy clouds: clustered ellipses pushed around by fractal noise. Static once rendered; animated only with transforms. */
export default function Clouds({ id, seed, count, band, size, tint = "#ffffff", shade = "#c9d3da", className, opacity = 1 }: Props) {
  const r = rng(seed);
  const clouds = Array.from({ length: count }, (_, i) => {
    const cx = ((i + 0.5) / count) * W + (r() - 0.5) * (W / count);
    const cy = band[0] + r() * (band[1] - band[0]);
    const s = size[0] + r() * (size[1] - size[0]);
    const puffs = Array.from({ length: 7 }, (_, k) => ({
      x: cx + (k - 3) * s * 0.32 + (r() - 0.5) * s * 0.2,
      y: cy - Math.sin((k / 6) * Math.PI) * s * (0.22 + r() * 0.18),
      rx: s * (0.28 + r() * 0.2),
      ry: s * (0.2 + r() * 0.14),
    }));
    return { cx, cy, s, puffs };
  });
  return (
    <svg className={className} viewBox={`0 0 ${W} 900`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" style={{ opacity }}>
      <defs>
        <filter id={`${id}-f`} x="-30%" y="-60%" width="160%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="4" seed={seed % 97} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="70" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="2.2" />
        </filter>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.35" stopColor={tint} />
          <stop offset="1" stopColor={shade} />
        </linearGradient>
      </defs>
      <g filter={`url(#${id}-f)`} fill={`url(#${id}-g)`}>
        {clouds.map((c, i) => (
          <g key={i}>
            {c.puffs.map((p, k) => (
              <ellipse key={k} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} />
            ))}
            <rect x={c.cx - c.s * 1.1} y={c.cy - c.s * 0.05} width={c.s * 2.2} height={c.s * 0.22} rx={c.s * 0.11} />
          </g>
        ))}
      </g>
    </svg>
  );
}
