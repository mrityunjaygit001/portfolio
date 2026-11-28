"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { timeline } from "@/lib/data";

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(".jr-fill", { scaleX: 0, scaleY: 0 }, {
          scaleX: 1, scaleY: 1, ease: "none",
          scrollTrigger: { trigger: ".jr-list", start: "top 75%", end: "bottom 55%", scrub: 0.5 },
        });
        gsap.utils.toArray<HTMLElement>(".jr-item").forEach(item => {
          gsap.fromTo(item, { opacity: 0.18, y: 30 }, {
            opacity: 1, y: 0, ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 85%", end: "top 55%", scrub: 0.5 },
          });
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={root} className="journey" aria-labelledby="journey-title">
      <div className="container">
        <header className="sec-head">
          <p className="ab-label">Journey</p>
          <h2 id="journey-title">the story so far</h2>
        </header>
        <div className="jr-wrap">
        <span className="jr-track" aria-hidden="true"><span className="jr-fill" /></span>
        <ol className="jr-list">
          {timeline.map((t, i) => (
            <li key={t.title} className="jr-item">
              <span className="jr-dot" aria-hidden="true" />
              <p className="jr-year"><span className="sr-only">Year </span>{t.year}</p>
              <h3><span className="jr-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{t.title}</h3>
              <p>{t.body}</p>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
