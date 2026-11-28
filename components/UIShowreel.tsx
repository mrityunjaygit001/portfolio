"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";

export default function UIShowreel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !motion.matches && !userPaused.current) {
        void video.play().catch(() => { /* The play button handles blocked autoplay. */ });
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.2 });
    observer.observe(video);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      void video.play().catch(() => setFailed(true));
    } else {
      userPaused.current = true;
      video.pause();
    }
  }

  return <figure className="showreel">
    <div className="showreel-top"><span><span className="film-dot" /> DESIGN → DEVELOPMENT</span><span>12 SEC / NO AUDIO</span></div>
    <div className="showreel-screen">
      <video ref={videoRef} muted loop playsInline preload="none" width={900} height={900}
        poster="/media/ui-showreel-poster.png" aria-label="Animated mobile interface showcase"
        aria-describedby="showreel-description" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }}>
        <source src="/media/ui-showreel.webm" type="video/webm" />
      </video>
      <button type="button" className="film-control" onClick={togglePlayback} disabled={failed}
        aria-label={playing ? "Pause UI video" : "Play UI video"}>
        {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Pause film" : "Play film"}
      </button>
    </div>
    <figcaption><div><strong>A little motion. A lot of intention.</strong><p id="showreel-description">Illustrative UI studies: payments, care, shopping, and fitness.</p>{failed && <p>Video unavailable. Explore the project previews below.</p>}</div><a href="#projects" aria-label="Explore the projects in the showcase"><ArrowUpRight size={22} /></a></figcaption>
  </figure>;
}
