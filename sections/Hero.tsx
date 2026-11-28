"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { areaPath, cavePath, crest, facets, FIGURE, groundPath, ridge, snowPath, treeLine } from "@/lib/landscape";
import Clouds from "@/components/scene/Clouds";
import { site } from "@/lib/data";

/* ---------- Static geometry (seeded, identical on server and client) ---------- */
const far = ridge({ seed: 11, base: 560, amp: 170, rough: 0.58, peaks: [{ x: 230, h: 160, w: 120 }, { x: 1200, h: 190, w: 140 }, { x: 640, h: 90, w: 90 }] });
const mid = ridge({ seed: 7, base: 700, amp: 210, rough: 0.62, depth: 9, peaks: [{ x: 780, h: 330, w: 120 }, { x: 620, h: 220, w: 90 }, { x: 960, h: 250, w: 100 }, { x: 400, h: 150, w: 110 }, { x: 1330, h: 270, w: 120 }] });
const front = ridge({ seed: 29, base: 770, amp: 130, rough: 0.6, depth: 9, peaks: [{ x: 170, h: 190, w: 120 }, { x: 1490, h: 230, w: 130 }, { x: 1080, h: 80, w: 120 }] });
const near = ridge({ seed: 5, base: 805, amp: 50, rough: 0.6, depth: 9, peaks: [{ x: 120, h: 60, w: 200 }, { x: 1500, h: 80, w: 220 }] });

const GEO = {
  far: areaPath(far),
  mid: areaPath(mid),
  midSnow: snowPath(mid, 3, 520),
  midFacets: facets(mid, 9, { window: 6, drop: 460 }),
  midCrest: crest(mid),
  front: areaPath(front),
  frontSnow: snowPath(front, 13, 700),
  frontFacets: facets(front, 19, { window: 6, drop: 300 }),
  near: areaPath(near),
  trees: treeLine(near, 21, { min: 26, max: 74, density: 0.6 }),
  cave: cavePath(4),
  ground: groundPath(17),
};

const LETTERS = site.firstName.toUpperCase().split("");

/** Fallback hero: the layered mountain parallax. Replaced automatically when a hero video is added. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(".hero-letter", { yPercent: 120, opacity: 0, duration: 1, stagger: 0.04 }, 0.1)
          .from(".hl-mid, .hl-front", { yPercent: 8, duration: 1.4 }, 0)
          .from(".hl-near", { yPercent: 14, duration: 1.4 }, 0)
          .from(".hl-clouds-back", { opacity: 0, scale: 1.12, duration: 1.6 }, 0)
          .from(".hero-ui > *", { opacity: 0, y: 14, duration: 0.7, stagger: 0.06 }, 0.5);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "+=150%", scrub: 0.5, pin: true, anticipatePin: 1 },
        });
        tl.to(".hero-ui", { opacity: 0, y: -24, duration: 0.12 }, 0)
          .to(".hl-sky", { yPercent: -6, duration: 1 }, 0)
          .to(".hl-clouds-back", { yPercent: -14, xPercent: -4, scale: 1.08, duration: 1 }, 0)
          .to(".hl-far", { yPercent: -5, duration: 1 }, 0)
          .to(".hl-mid", { yPercent: -9, scale: 1.04, duration: 1 }, 0)
          .to(".hl-front", { yPercent: -13, scale: 1.06, duration: 1 }, 0)
          .to(".hero-word", { yPercent: 70, scale: 0.92, duration: 0.6 }, 0)
          .to(".hero-word", { opacity: 0, duration: 0.2 }, 0.42)
          .to(".hl-near", { yPercent: -24, duration: 0.7 }, 0)
          .to(".hl-clouds-front", { scale: 1.9, opacity: 0, duration: 0.45 }, 0)
          .fromTo(".hl-cave", { scale: 3.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "power2.out" }, 0.28)
          .fromTo(".hl-ground", { yPercent: 70 }, { yPercent: 0, duration: 0.5, ease: "power2.out" }, 0.45)
          .fromTo(".hl-figure", { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: "power2.out" }, 0.62)
          .fromTo(".hero-end", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2 }, 0.82);

        if (window.matchMedia("(pointer: fine)").matches) {
          const x = gsap.quickTo(el, "--px", { duration: 1, ease: "power3.out" });
          const y = gsap.quickTo(el, "--py", { duration: 1, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            x((e.clientX / window.innerWidth - 0.5) * 2);
            y((e.clientY / window.innerHeight - 0.5) * 2);
          };
          window.addEventListener("pointermove", move, { passive: true });
          return () => window.removeEventListener("pointermove", move);
        }
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const svg = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice", "aria-hidden": true, focusable: false } as const;

  return (
    <section id="home" ref={root} className="hero hero-landscape" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hl hl-sky" aria-hidden="true"><div className="pl" style={{ "--d": 4 } as React.CSSProperties}><div className="sky-sun" /></div></div>
        <div className="hl hl-clouds-back" aria-hidden="true">
          <div className="pl" style={{ "--d": 10 } as React.CSSProperties}>
            <Clouds id="cb" seed={3} count={5} band={[90, 330]} size={[160, 300]} shade="#d4dde2" />
          </div>
        </div>

        <svg className="hl hl-far" {...svg}>
          <defs>
            <linearGradient id="g-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9c4cf" /><stop offset="0.7" stopColor="#cfdcdf" /></linearGradient>
          </defs>
          <g className="pl" style={{ "--d": 6 } as React.CSSProperties}><path d={GEO.far} fill="url(#g-far)" /></g>
        </svg>

        <svg className="hl hl-mid" {...svg}>
          <defs>
            <linearGradient id="g-mid" x1="0" y1="0.25" x2="0" y2="1">
              <stop offset="0" stopColor="#f0a07a" /><stop offset="0.3" stopColor="#c9704f" /><stop offset="0.6" stopColor="#7b4c48" /><stop offset="1" stopColor="#2e3038" />
            </linearGradient>
            <linearGradient id="g-shade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#1d2230" stopOpacity="0" /><stop offset="0.5" stopColor="#1d2230" stopOpacity="0.05" /><stop offset="0.78" stopColor="#1d2230" stopOpacity="0.38" /><stop offset="1" stopColor="#1d2230" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="g-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff8f1" /><stop offset="1" stopColor="#e6dbd6" /></linearGradient>
            <clipPath id="c-mid"><path d={GEO.mid} /></clipPath>
          </defs>
          <g className="pl" style={{ "--d": 9 } as React.CSSProperties}>
            <path d={GEO.mid} fill="url(#g-mid)" />
            <g clipPath="url(#c-mid)">
              <path d={GEO.midFacets} fill="#3b2530" opacity="0.3" />
              <path d={GEO.midSnow} fill="url(#g-snow)" opacity="0.95" />
              <rect width="1600" height="900" fill="url(#g-shade)" />
              <path d={GEO.midCrest} fill="none" stroke="#fff1e2" strokeOpacity="0.55" strokeWidth="2.5" />
            </g>
          </g>
        </svg>

        <svg className="hl hl-front" {...svg}>
          <defs>
            <linearGradient id="g-front" x1="0" y1="0.3" x2="0" y2="1"><stop offset="0" stopColor="#9c6a5f" /><stop offset="0.45" stopColor="#4b4249" /><stop offset="1" stopColor="#23272f" /></linearGradient>
            <clipPath id="c-front"><path d={GEO.front} /></clipPath>
          </defs>
          <g className="pl" style={{ "--d": 13 } as React.CSSProperties}>
            <path d={GEO.front} fill="url(#g-front)" />
            <g clipPath="url(#c-front)">
              <path d={GEO.frontFacets} fill="#1f1a24" opacity="0.34" />
              <path d={GEO.frontSnow} fill="#f3ece8" opacity="0.9" />
            </g>
          </g>
        </svg>

        <h1 id="hero-title" className="hero-word">
          <span className="hero-word-inner pl" style={{ "--d": 16 } as React.CSSProperties} aria-hidden="true">
            {LETTERS.map((l, i) => <span key={i} className="hero-letter">{l}</span>)}
          </span>
          <span className="sr-only">{site.name}, Flutter Developer and UI/UX Designer</span>
        </h1>

        <div className="hl hl-mist" aria-hidden="true" />

        <svg className="hl hl-near" {...svg}>
          <defs>
            <linearGradient id="g-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d2a2c" /><stop offset="0.3" stopColor="#111819" /></linearGradient>
          </defs>
          <g className="pl" style={{ "--d": 22 } as React.CSSProperties} fill="url(#g-near)">
            <path d={GEO.near} />
            <path d={GEO.trees} />
          </g>
        </svg>

        <div className="hl hl-clouds-front" aria-hidden="true">
          <Clouds id="cf" seed={41} count={3} band={[640, 720]} size={[200, 340]} shade="#eef0f0" opacity={0.6} />
        </div>

        <svg className="hl hl-cave" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
          <defs>
            <filter id="f-rock" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="8" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="60" xChannelSelector="R" yChannelSelector="G" result="d" />
              <feDiffuseLighting in="n" surfaceScale="3" lightingColor="#8c9aa5" result="l"><feDistantLight azimuth="235" elevation="38" /></feDiffuseLighting>
              <feComposite in="l" in2="d" operator="in" result="lit" />
              <feBlend in="lit" in2="d" mode="multiply" />
            </filter>
          </defs>
          <path d={GEO.cave} fill="#262b31" fillRule="evenodd" filter="url(#f-rock)" />
        </svg>

        <svg className="hl hl-ground" {...svg}>
          <path d={GEO.ground} fill="#0a0c0f" />
          <path d="M690 700C705 655 752 636 800 636S895 655 910 700Z" fill="#0a0c0f" />
          <g className="hl-figure"><path d={FIGURE} transform="translate(800 640) scale(1.08)" fill="#0a0c0f" /></g>
        </svg>

        <div className="hero-ui">
          <p className="hero-meta hero-meta-left">{site.roles[0]}<br />&amp; UI/UX Designer</p>
          <a className="hero-scroll" href="#intro" aria-label="Scroll to the introduction"><span className="mouse" aria-hidden="true"><span /></span><span aria-hidden="true">Scroll</span></a>
          <p className="hero-meta hero-meta-right">Based in {site.location}<br />Currently at {site.company}</p>
        </div>
        <p className="hero-end" aria-hidden="true">Every journey starts with a first screen.</p>
        <div className="grain" aria-hidden="true" />
      </div>
    </section>
  );
}
