"use client";
import type Lenis from "lenis";

declare global {
  interface Window { __lenis?: Lenis | null }
}

/** Scroll to an element through Lenis when it is running, natively otherwise. */
export function scrollToTarget(target: string | HTMLElement) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.__lenis && !reduce) window.__lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}
