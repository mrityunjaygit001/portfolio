"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { areaPath, facets, ridge, snowPath, treeLine } from "@/lib/landscape";
import { site } from "@/lib/data";

const LINE = "Flutter apps designed to feel effortless, built to last.";

type Palette = { sky: [string, string]; far: string; rock: [string, string]; near: string; glow: string };

const cards: { k: string; label: string; value: string; note: string; seed: number; pal: Palette }[] = [
  { k: "01", label: "Role", value: site.role, note: `at ${site.company}`, seed: 2,
    pal: { sky: ["#5f9fb0", "#e6e2d8"], far: "#9fb7c2", rock: ["#e59a74", "#4c3d44"], near: "#141b1d", glow: "rgba(255,236,210,.7)" } },
  { k: "02", label: "Experience", value: site.experience, note: "shipping production apps", seed: 8,
    pal: { sky: ["#c98f7a", "#f1d9c4"], far: "#c8a49a", rock: ["#a35f55", "#2d2430"], near: "#120f14", glow: "rgba(255,214,170,.8)" } },
  { k: "03", label: "Process", value: "Figma → Store", note: "design and code, end to end", seed: 15,
    pal: { sky: ["#6d86a6", "#d8dee6"], far: "#9aa8bd", rock: ["#c7d0dc", "#3b4352"], near: "#11151c", glow: "rgba(235,242,255,.6)" } },
];

function MiniScape({ seed, pal }: { seed: number; pal: Palette }) {
  const farR = ridge({ seed: seed + 3, base: 560, amp: 180, rough: 0.58, peaks: [{ x: 300, h: 140, w: 140 }, { x: 1250, h: 160, w: 150 }] });
  const midR = ridge({ seed, base: 720, amp: 200, rough: 0.62, depth: 8, peaks: [{ x: 820, h: 340, w: 130 }, { x: 560, h: 200, w: 110 }, { x: 1080, h: 230, w: 120 }] });
  const nearR = ridge({ seed: seed + 50, base: 820, amp: 50, rough: 0.6, depth: 8 });
  const id = `ms-${seed}`;
  return (
    <svg className="card-scape" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.sky[0]} /><stop offset="0.75" stopColor={pal.sky[1]} /></linearGradient>
        <linearGradient id={`${id}-r`} x1="0" y1="0.3" x2="0" y2="1"><stop offset="0" stopColor={pal.rock[0]} /><stop offset="1" stopColor={pal.rock[1]} /></linearGradient>
        <radialGradient id={`${id}-g`} cx="0.55" cy="0.45" r="0.5"><stop offset="0" stopColor={pal.glow} /><stop offset="1" stopColor={pal.glow} stopOpacity="0" /></radialGradient>
        <clipPath id={`${id}-c`}><path d={areaPath(midR)} /></clipPath>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}-s)`} />
      <rect width="1600" height="900" fill={`url(#${id}-g)`} />
      <path d={areaPath(farR)} fill={pal.far} opacity="0.8" />
      <path d={areaPath(midR)} fill={`url(#${id}-r)`} />
      <g clipPath={`url(#${id}-c)`}>
        <path d={facets(midR, seed + 7, { window: 5, drop: 380 })} fill="#1b1420" opacity="0.32" />
        <path d={snowPath(midR, seed + 1, 520)} fill="#fbf6f1" opacity="0.92" />
      </g>
      <path d={areaPath(nearR)} fill={pal.near} />
      <path d={treeLine(nearR, seed + 9, { min: 30, max: 80, density: 0.6 })} fill={pal.near} />
    </svg>
  );
}

export default function Statement() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(".st-word", { opacity: 0.14 }, {
          opacity: 1, stagger: 0.08, ease: "none",
          scrollTrigger: { trigger: ".st-line", start: "top 88%", end: "bottom 62%", scrub: 0.3 },
        });
        gsap.utils.toArray<HTMLElement>(".st-card").forEach((card, i) => {
          gsap.fromTo(card, { yPercent: 30 + i * 22 }, {
            yPercent: -6 * i, ease: "none",
            scrollTrigger: { trigger: ".st-cards", start: "top bottom", end: "bottom 30%", scrub: true },
          });
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="intro" ref={root} className="statement" aria-labelledby="statement-title">
      <div className="container">
        <p className="eyebrow eyebrow-dark">{site.name} — Portfolio 2026</p>
        <h2 id="statement-title" className="st-line">
          {LINE.split(" ").map((w, i) => <span key={i} className="st-word">{w} </span>)}
        </h2>
        <ul className="st-cards">
          {cards.map(c => (
            <li key={c.k} className="st-card">
              <MiniScape seed={c.seed} pal={c.pal} />
              <div className="st-card-body">
                <span className="st-card-k">{c.k} — {c.label}</span>
                <strong>{c.value}</strong>
                <span>{c.note}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
