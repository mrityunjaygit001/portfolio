"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import "@/lib/scroll";

/** Lenis inertia scrolling driven by GSAP's ticker so pinned scenes and smooth scroll share one clock. */
export default function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);

    const start = () => {
      if (lenis || motion.matches) return;
      lenis = new Lenis({ lerp: 0.15, wheelMultiplier: 1.15, touchMultiplier: 1.4, anchors: { offset: 0 } });
      lenis.on("scroll", ScrollTrigger.update);
      window.__lenis = lenis;
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      document.documentElement.classList.add("has-smooth");
    };
    const stop = () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      window.__lenis = null;
      document.documentElement.classList.remove("has-smooth");
    };
    const onMotion = () => (motion.matches ? stop() : start());

    start();
    motion.addEventListener("change", onMotion);
    const onLock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis?.stop() : lenis?.start());
    window.addEventListener("scroll-lock", onLock);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      motion.removeEventListener("change", onMotion);
      window.removeEventListener("scroll-lock", onLock);
      stop();
    };
  }, []);
  return null;
}
