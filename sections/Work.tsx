"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { projects } from "@/lib/data";
import Phone from "@/components/Phone";
import AppScreen from "@/components/AppScreen";
import { scrollToTarget } from "@/lib/scroll";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [live, setLive] = useState(false);
  const busy = useRef(false);
  const startX = useRef<number | null>(null);

  const go = useCallback((target: number, direction?: "next" | "prev") => {
    const n = projects.length;
    const next = ((target % n) + n) % n;
    if (next === active || busy.current) return;
    busy.current = true;
    setLive(true);
    setDir(direction ?? (next > active ? "next" : "prev"));
    setLeaving(active);
    setActive(next);
    window.setTimeout(() => { busy.current = false; }, 520);
    window.setTimeout(() => setLeaving(l => (l === active ? null : l)), 720);
  }, [active]);

  const step = (d: 1 | -1) => go(active + d, d === 1 ? "next" : "prev");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(".ws-card", { y: 120, rotateX: 14, opacity: 0 }, {
          y: 0, rotateX: 0, opacity: 1, duration: 0.9, ease: "expo.out",
          scrollTrigger: { trigger: ".ws-card", start: "top 88%" },
        });
        gsap.fromTo(".wi-row", { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power3.out",
          scrollTrigger: { trigger: ".wi-list", start: "top 85%" },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const p = projects[active];
  const vars = { "--p-c": p.color, "--p-ink": p.ink, "--p-deep": p.deep } as CSSProperties;

  return (
    <section id="work" ref={root} className="work" aria-labelledby="work-title">
      <div className="container">
        <header className="sec-head">
          <p className="ab-label">Projects</p>
          <h2 id="work-title">selected work</h2>
        </header>

        <div
          className={`ws ${live ? "is-live" : ""}`}
          data-dir={dir}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
          onKeyDown={e => {
            if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
          }}
        >
          <div
            ref={card}
            className="ws-card"
            style={vars}
            onPointerDown={e => { startX.current = e.clientX; }}
            onPointerUp={e => {
              if (startX.current === null) return;
              const dx = e.clientX - startX.current;
              startX.current = null;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
          >
            <div className="ws-brand" aria-hidden="true"><b>MM</b><span>Work</span></div>

            {projects.map((proj, i) => {
              const state = i === active ? "active" : i === leaving ? "leaving" : "idle";
              return (
                <article
                  key={proj.title}
                  className="ws-slide"
                  data-state={state}
                  aria-hidden={i !== active}
                  inert={i !== active}
                  style={{ "--p-c": proj.color, "--p-ink": proj.ink, "--p-deep": proj.deep } as CSSProperties}
                  aria-labelledby={`ws-title-${i}`}
                >
                  <p className="ws-bgword" aria-hidden="true">{proj.tag.replace("-", "").toUpperCase()}</p>
                  <div className="ws-panel ws-panel-deep" aria-hidden="true"><span className="ws-panel-glow" /></div>
                  <div className="ws-panel ws-panel-color" aria-hidden="true" />
                  <div className="ws-visual">
                    <Phone className="ws-phone" accent={proj.color} label={`${proj.title} interface preview`}>
                      <AppScreen kind={proj.screen} />
                    </Phone>
                    <div className="ws-chip" aria-hidden="true"><strong>{proj.stat.value}</strong><span>{proj.stat.label}</span></div>
                  </div>
                  <div className="ws-text">
                    <p className="ws-crumb"><span>Work</span> / <b>{proj.tag}</b></p>
                    <h3 id={`ws-title-${i}`} className="ws-title"><span>{proj.title}</span></h3>
                    <p className="ws-desc">{proj.description}</p>
                    <ul className="ws-tech" aria-label="Built with">{proj.tech.map(t => <li key={t}>{t}</li>)}</ul>
                  </div>
                </article>
              );
            })}

            <div className="ws-dots">
              {projects.map((proj, i) => (
                <button key={proj.title} type="button" onClick={() => go(i)} aria-label={`Show ${proj.title}`} aria-current={i === active ? "true" : undefined}><span /></button>
              ))}
            </div>
            <p className="ws-count" aria-hidden="true"><b>{pad(active + 1)}</b> / {pad(projects.length)}</p>
            <button type="button" className="ws-arrow ws-prev" onClick={() => step(-1)} aria-label="Previous project"><ArrowLeft size={20} aria-hidden="true" /></button>
            <button type="button" className="ws-arrow ws-next" onClick={() => step(1)} aria-label="Next project"><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
          <p className="sr-only" aria-live="polite">{`Project ${active + 1} of ${projects.length}: ${p.title}`}</p>
        </div>
        <p className="ws-note">Interface previews are illustrative recreations of each app.</p>

        <ol className="wi-list" aria-label="All projects">
          {projects.map((proj, i) => (
            <li key={proj.title} className="wi-row" style={{ "--p-ink": proj.ink, "--p-c": proj.color } as CSSProperties}>
              <button type="button" onClick={() => { go(i); if (card.current) scrollToTarget(card.current); }} aria-label={`Open ${proj.title} in the showcase`}>
                <span className="wi-n">{pad(i + 1)}</span>
                <span className="wi-title">{proj.title.toLowerCase()}</span>
                <span className="wi-meta">{proj.tag} · {proj.year}</span>
                <ArrowUpRight className="wi-arrow" size={22} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
