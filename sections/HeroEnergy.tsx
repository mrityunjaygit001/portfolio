"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";
import { createEnergy, type EnergyState } from "@/components/scene/energyRenderer";
import { site } from "@/lib/data";

/** Slow-motion base speed of the scene clock. Scrolling speeds it up, then it eases back. */
const SLOW_MO = 0.42;

/**
 * Default hero: rings of blue and ember light orbiting the name in a smoky arena,
 * rendered live with WebGL. Replaced automatically if public/media/hero.mp4 exists.
 */
export default function HeroEnergy() {
  const root = useRef<HTMLElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !back.current || !front.current) return;

    let energy: ReturnType<typeof createEnergy>;
    try {
      energy = createEnergy(back.current, front.current);
    } catch {
      el.classList.add("no-gl");
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const state: EnergyState = { intro: 0, zoom: 1, flash: 0, fade: 0, px: 0, py: 0 };
    const pointer = { x: 0, y: 0 };
    let clock = 6;
    let boost = 0;
    let targetBoost = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const still = () => {
      state.intro = 1;
      energy.draw(9, state);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      if (last) energy.report(now - last);
      last = now;
      boost += (targetBoost - boost) * 0.06;
      targetBoost *= 0.92;
      clock += dt * (SLOW_MO + boost);
      state.px += (pointer.x - state.px) * 0.04;
      state.py += (pointer.y - state.py) * 0.04;
      energy.draw(clock, state);
    };
    const start = () => { if (!raf && visible && !document.hidden && !reduce.matches) { last = 0; raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop(); });
    io.observe(el);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const onResize = () => { energy.resize(); if (reduce.matches) still(); };
    window.addEventListener("resize", onResize);
    const onMotion = () => { if (reduce.matches) { stop(); still(); } else start(); };
    reduce.addEventListener("change", onMotion);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Ignition: a flash, then rings light up one by one and the name rises out of the blur.
        gsap.timeline()
          .fromTo(state, { flash: 0.7 }, { flash: 0, duration: 1.6, ease: "power2.out" }, 0)
          .to(state, { intro: 1, duration: 2.8, ease: "power2.inOut" }, 0)
          .from(".he-name .line > span", { yPercent: 110, filter: "blur(14px)", duration: 1.3, stagger: 0.12, ease: "expo.out" }, 0.55)
          .from(".hv-eyebrow, .hv-tag", { opacity: 0, y: 16, duration: 0.9, stagger: 0.1, ease: "expo.out" }, 1.0)
          .from(".hero-ui > *", { opacity: 0, y: 14, duration: 0.8, stagger: 0.06, ease: "expo.out" }, 1.2);

        // Scroll: the camera pushes through the rings, a flash of light, then darkness.
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el, start: "top top", end: "+=130%", scrub: 0.6, pin: true, anticipatePin: 1,
            onUpdate: self => { targetBoost = Math.min(Math.abs(self.getVelocity()) / 900, 3.2); },
          },
        })
          .to(".hero-ui", { opacity: 0, y: -20, duration: 0.1 }, 0)
          .to(".hv-content", { scale: 1.14, opacity: 0, filter: "blur(10px)", duration: 0.36, ease: "power1.in" }, 0)
          .to(state, { zoom: 3.4, duration: 0.8, ease: "power2.in" }, 0)
          .to(state, { flash: 0.7, duration: 0.1, ease: "power2.in" }, 0.42)
          .to(state, { flash: 0, duration: 0.2, ease: "power2.out" }, 0.52)
          .to(state, { fade: 0.78, duration: 0.4 }, 0.6)
          .fromTo(".hero-end", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.16 }, 0.74)
          .to({}, { duration: 0.08 });

        if (window.matchMedia("(pointer: fine)").matches) {
          const move = (e: PointerEvent) => {
            pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
            pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
          };
          window.addEventListener("pointermove", move, { passive: true });
          return () => window.removeEventListener("pointermove", move);
        }
      });
    }, el);

    if (reduce.matches) still(); else start();
    ScrollTrigger.refresh();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onMotion);
      ctx.revert();
      energy.dispose();
    };
  }, []);

  return (
    <section id="home" ref={root} className="hero hero-energy" aria-labelledby="hero-title">
      <div className="hero-stage">
        <canvas ref={back} className="he-canvas he-back" aria-hidden="true" />
        <div className="hv-content">
          <p className="hv-eyebrow">Portfolio 2026 · {site.location}</p>
          <h1 id="hero-title" className="hv-name he-name">
            <span className="line"><span>{site.firstName.toUpperCase()}</span></span>
            <span className="line"><span>{site.lastName.toUpperCase()}</span></span>
          </h1>
          <p className="hv-tag">{site.role} &amp; <em>UI/UX Designer</em></p>
        </div>
        <canvas ref={front} className="he-canvas he-front" aria-hidden="true" />

        <div className="hero-ui">
          <p className="hero-meta hero-meta-left">Currently at<br />{site.company}</p>
          <a className="hero-scroll" href="#intro" aria-label="Scroll to the introduction"><span className="mouse" aria-hidden="true"><span /></span><span aria-hidden="true">Scroll</span></a>
          <p className="hero-meta hero-meta-right">{site.experience} building<br />production apps</p>
        </div>
        <p className="hero-end" aria-hidden="true">Energy in every <em>pixel.</em></p>
      </div>
    </section>
  );
}
