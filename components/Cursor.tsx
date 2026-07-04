"use client";

import { useEffect, useRef } from "react";

type TrailPoint = { x: number; y: number; t: number };
type Ripple = { x: number; y: number; t: number };

const TRAIL_LIFE = 420; // ms
const RIPPLE_LIFE = 620; // ms

export default function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;

    root.style.display = "block";
    document.body.classList.add("custom-cursor");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let hovering = false;
    let pressed = false;
    let raf = 0;
    const trail: TrailPoint[] = [];
    const ripples: Ripple[] = [];

    const isInteractive = (el: Element | null) =>
      !!el?.closest('a, button, [role="button"], input, textarea, label, [data-cursor="hover"]');

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      hovering = isInteractive(e.target as Element);
      trail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    };
    const onDown = (e: MouseEvent) => {
      pressed = true;
      ripples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    };
    const onUp = () => {
      pressed = false;
    };

    const tick = () => {
      const now = performance.now();
      ring.x += (mouse.x - ring.x) * 0.18;
      ring.y += (mouse.y - ring.y) * 0.18;

      // ----- canvas: comet trail + ripples -----
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      while (trail.length && now - trail[0].t > TRAIL_LIFE) trail.shift();
      for (const p of trail) {
        const life = 1 - (now - p.t) / TRAIL_LIFE; // 1 fresh → 0 dead
        const radius = 14 * life + 2;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        g.addColorStop(0, `rgba(34, 211, 238, ${0.15 * life})`);
        g.addColorStop(0.5, `rgba(56, 189, 248, ${0.07 * life})`);
        g.addColorStop(1, "rgba(59, 130, 246, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        const life = (now - rp.t) / RIPPLE_LIFE;
        if (life >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const ease = 1 - Math.pow(1 - life, 3);
        const radius = 8 + ease * 52;
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.5 * (1 - life)})`;
        ctx.lineWidth = 1.5 * (1 - life) + 0.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.3 * (1 - life)})`;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius * 0.65, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";

      // ----- DOM: dot + ring -----
      if (dotRef.current)
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%,-50%) scale(${pressed ? 0.6 : 1})`;
      if (ringRef.current) {
        const s = pressed ? 0.8 : hovering ? 2.1 : 1;
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%,-50%) scale(${s})`;
        ringRef.current.style.borderColor = hovering
          ? "rgba(96,165,250,0.9)"
          : "rgba(255,255,255,0.35)";
        ringRef.current.style.boxShadow = hovering
          ? "0 0 24px rgba(59,130,246,0.45)"
          : "0 0 12px rgba(59,130,246,0.15)";
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
      document.body.classList.remove("custom-cursor");
      root.style.display = "none";
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      style={{ display: "none" }}
      className="pointer-events-none fixed inset-0 z-[100]"
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border transition-[border-color] duration-300"
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(96,165,250,0.9)]"
      />
    </div>
  );
}
