"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { site } from "@/lib/data";

export type HeroVideoProps = {
  src: string;
  mobileSrc: string | null;
  poster: string | null;
  /** "loop": plays on its own in the background. "scrub": the video advances as you scroll (like the EAGLE reference). */
  mode: "loop" | "scrub";
};

/** Full-screen video hero. Used automatically when public/media/hero.mp4 (or .webm) exists. */
export default function HeroVideo({ src, mobileSrc, poster, mode }: HeroVideoProps) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  // Pick the portrait file on phones, then load it.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const portrait = window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches;
    v.src = portrait && mobileSrc ? mobileSrc : src;
    v.load();
  }, [src, mobileSrc]);

  // Loop mode: play only while visible, never for reduced-motion visitors unless they press play.
  useEffect(() => {
    const v = video.current;
    if (!v || mode !== "loop") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const update = () => {
      if (visible && !document.hidden && !motion.matches && !userPaused.current) void v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }, { threshold: 0.1 });
    io.observe(v);
    v.addEventListener("loadeddata", update);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      v.removeEventListener("loadeddata", update);
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [mode]);

  // Motion: entrance, and either a scroll-scrubbed timeline or a parallax exit.
  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!el || !v) return;
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.timeline({ defaults: { ease: "expo.out" } })
          .from(".hv-video", { scale: 1.15, duration: 1.8 }, 0)
          .from(".hv-name .line > span", { yPercent: 110, duration: 1, stagger: 0.08 }, 0.15)
          .from(".hv-eyebrow, .hv-tag", { opacity: 0, y: 16, duration: 0.8, stagger: 0.08 }, 0.45)
          .from(".hero-ui > *", { opacity: 0, y: 14, duration: 0.7, stagger: 0.06 }, 0.55);

        if (mode === "scrub") {
          // iOS only allows seeking after the video has been played once.
          const unlock = () => { void v.play().then(() => v.pause()).catch(() => {}); };
          window.addEventListener("touchstart", unlock, { once: true, passive: true });
          const clip = { t: 0 };
          gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "+=160%", scrub: 0.5, pin: true, anticipatePin: 1 },
          })
            .to(clip, { t: 1, duration: 1, onUpdate: () => { if (v.duration) v.currentTime = clip.t * (v.duration - 0.05); } }, 0)
            .to(".hv-content, .hero-ui", { opacity: 0, y: -40, duration: 0.2 }, 0)
            .fromTo(".hero-end", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.15 }, 0.8);
          return () => window.removeEventListener("touchstart", unlock);
        }

        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.4 },
        })
          .to(".hv-video", { scale: 1.12, yPercent: 8 }, 0)
          .to(".hv-content", { yPercent: -35, opacity: 0 }, 0)
          .to(".hv-scrim", { opacity: 1 }, 0);
      });
    }, el);
    return () => ctx.revert();
  }, [mode]);

  function toggle() {
    const v = video.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; void v.play().catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  }

  return (
    <section id="home" ref={root} className={`hero hero-video is-${mode}`} aria-labelledby="hero-title">
      <div className="hero-stage">
        <video
          ref={video}
          className="hv-video"
          muted
          playsInline
          loop={mode === "loop"}
          preload={mode === "scrub" ? "auto" : "metadata"}
          poster={poster ?? undefined}
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <div className="hv-scrim" aria-hidden="true" />

        <div className="hv-content">
          <p className="hv-eyebrow">Portfolio 2026 · {site.location}</p>
          <h1 id="hero-title" className="hv-name">
            <span className="line"><span>{site.firstName.toUpperCase()}</span></span>
            <span className="line"><span>{site.lastName.toUpperCase()}</span></span>
          </h1>
          <p className="hv-tag">{site.role} &amp; <em>UI/UX Designer</em></p>
        </div>

        <div className="hero-ui">
          <p className="hero-meta hero-meta-left">Currently at<br />{site.company}</p>
          <a className="hero-scroll" href="#intro" aria-label="Scroll to the introduction"><span className="mouse" aria-hidden="true"><span /></span><span aria-hidden="true">Scroll</span></a>
          <p className="hero-meta hero-meta-right">{site.experience} building<br />production apps</p>
        </div>

        {mode === "loop" && (
          <button type="button" className="hv-toggle" onClick={toggle} aria-label={playing ? "Pause background video" : "Play background video"}>
            {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}<span>{playing ? "Pause" : "Play"}</span>
          </button>
        )}
        {mode === "scrub" && <p className="hero-end" aria-hidden="true">Every journey starts with a first screen.</p>}
        <div className="grain" aria-hidden="true" />
      </div>
    </section>
  );
}
