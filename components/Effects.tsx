"use client";
import { useEffect } from "react";

/** Site-wide progressive enhancements: scroll reveal, card spotlight, scroll progress, header state. */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scroll reveal
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | undefined;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach(el => el.classList.add("is-visible"));
    } else {
      root.classList.add("reveal-ready");
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      targets.forEach(el => observer!.observe(el));
    }

    // Spotlight that follows the pointer on cards
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };

    // Scroll progress + header state
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--scroll", String(max > 0 ? window.scrollY / max : 0));
        root.classList.toggle("is-scrolled", window.scrollY > 12);
      });
    };
    onScroll();
    document.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <>
    <div className="scroll-progress" aria-hidden="true" />
    <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
    <div className="noise" aria-hidden="true" />
  </>;
}
