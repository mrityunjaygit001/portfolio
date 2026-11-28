"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import Phone from "@/components/Phone";
import Clouds from "@/components/scene/Clouds";
import AppScreen from "@/components/AppScreen";
import { projects } from "@/lib/data";

function useFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !motion.matches && !userPaused.current) void video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }, { threshold: 0.25 });
    io.observe(video);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => { io.disconnect(); motion.removeEventListener("change", update); document.removeEventListener("visibilitychange", update); video.pause(); };
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; void v.play().catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  };
  return { ref, playing, setPlaying, toggle };
}

export default function Flight() {
  const root = useRef<HTMLElement>(null);
  const { ref: filmRef, playing, setPlaying, toggle } = useFilm();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, small: "(max-width: 819px)" }, c => {
        if (!c.conditions?.motion) return;
        const small = c.conditions.small;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "+=125%", scrub: 0.5, pin: true, anticipatePin: 1 },
        });
        // The approach: a distant speck that rushes the lens, then settles. Like the eagle diving at the camera.
        tl.fromTo(".fl-phone", {
          xPercent: small ? -40 : -110, yPercent: small ? -50 : -60, scale: 0.26, rotateX: 26, rotateY: -32, rotateZ: -24, filter: "blur(2px)",
        }, {
          xPercent: small ? -15 : -40, yPercent: small ? -10 : -18, scale: 0.46, rotateX: 18, rotateY: -26, rotateZ: -12, filter: "blur(0.5px)", duration: 0.26, ease: "power1.in",
        }, 0)
          .to(".fl-phone", { xPercent: 4, yPercent: 6, scale: 1.18, rotateX: 4, rotateY: -6, rotateZ: 6, filter: "blur(5px)", duration: 0.22, ease: "power2.in" }, 0.26)
          .to(".fl-phone", { xPercent: 0, yPercent: 0, scale: 1, rotateX: 6, rotateY: -16, rotateZ: 3, filter: "blur(0px)", duration: 0.16, ease: "power3.out" }, 0.48)
          .fromTo(".fl-streaks", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1.15, duration: 0.24, ease: "power2.in" }, 0.26)
          .to(".fl-streaks", { opacity: 0, scale: 1.5, duration: 0.16 }, 0.5)
          .fromTo(".fl-clouds", { scale: 1.5, yPercent: 10 }, { scale: 1, yPercent: 0, duration: 0.7 }, 0)
          .fromTo(".fl-word", { opacity: 0, scale: 1.25, letterSpacing: "0.3em" }, { opacity: 1, scale: 1, letterSpacing: "0.04em", duration: 0.5, ease: "power2.out" }, 0.3)
          .fromTo(".fl-copy > *", { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.22, ease: "power2.out" }, 0.6)
          .fromTo(".fl-card", { opacity: 0, y: 70, rotateX: -24 }, { opacity: 1, y: 0, rotateX: 0, stagger: 0.07, duration: 0.25, ease: "power2.out" }, 0.66)
          .to({}, { duration: 0.12 });

        if (window.matchMedia("(pointer: fine)").matches) {
          const ry = gsap.quickTo(".fl-tilt", "rotateY", { duration: 0.9, ease: "power3.out" });
          const rx = gsap.quickTo(".fl-tilt", "rotateX", { duration: 0.9, ease: "power3.out" });
          const move = (e: PointerEvent) => { ry((e.clientX / innerWidth - 0.5) * 14); rx(-(e.clientY / innerHeight - 0.5) * 10); };
          el.addEventListener("pointermove", move);
          return () => el.removeEventListener("pointermove", move);
        }
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="craft" ref={root} className="flight" aria-labelledby="flight-title">
      <div className="fl-stage">
        <div className="fl-sky" aria-hidden="true" />
        <div className="fl-clouds" aria-hidden="true">
          <Clouds id="fc" seed={63} count={4} band={[560, 860]} size={[300, 520]} shade="#dbe2e8" opacity={0.95} />
        </div>
        <p className="fl-word" aria-hidden="true">FLUTTER</p>
        <div className="fl-streaks" aria-hidden="true" />

        <div className="fl-phone-wrap">
          <div className="fl-phone">
            <div className="fl-tilt">
              <Phone className="fl-device">
                <div className="fl-screens">
                  {projects.map(p => (
                    <div key={p.title} className="fl-screen" style={{ "--accent": p.color } as CSSProperties}><AppScreen kind={p.screen} /></div>
                  ))}
                </div>
              </Phone>
              <span className="fl-shadow" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="container fl-layout">
          <div className="fl-copy">
            <p className="eyebrow">Flutter · Dart · Firebase</p>
            <h2 id="flight-title">Crafted for <em>every screen</em></h2>
            <p className="fl-lead">One codebase, two platforms, zero compromise. I design the interface, then build it in Flutter so it feels native on Android and iOS.</p>
            <div className="fl-actions">
              <a className="btn btn-yellow" href="#work">See the work</a>
              <a className="btn-text" href="#contact">Start a project <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <ul className="fl-cards" aria-label="Highlights">
            <li className="fl-card">
              <span className="fl-card-top"><small>Performance</small><i /></span>
              <span className="fl-card-media">
                <video ref={filmRef} muted loop playsInline preload="metadata" width={900} height={900} poster="/media/ui-showreel-poster.png"
                  aria-label="Animated mobile interface showcase" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
                  <source src="/media/ui-showreel.webm" type="video/webm" />
                </video>
                <button type="button" className="film-toggle" onClick={toggle} aria-label={playing ? "Pause UI video" : "Play UI video"}>
                  {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
                </button>
              </span>
              <span className="fl-card-cap">Smooth animations, tuned on real devices</span>
              <strong>60 fps</strong>
              <span className="fl-dots" aria-hidden="true"><i /><i /><i /></span>
            </li>
            <li className="fl-card">
              <span className="fl-card-top"><small>Coverage</small><i /></span>
              <span className="fl-card-img" style={{ backgroundPosition: "72% 62%" }} />
              <span className="fl-card-cap">Android and iOS from a single codebase</span>
              <strong>2 platforms</strong>
              <span className="fl-dots" aria-hidden="true"><i /><i /><i /></span>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
