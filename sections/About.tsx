"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK } from "@/lib/gsap";
import LocalTime from "@/components/LocalTime";
import { services, site, techStack } from "@/lib/data";

export default function About({ portrait }: { portrait: string | null }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // The blue stroke draws itself across the whole section as you scroll.
        gsap.fromTo(".ab-stroke path", { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, ease: "none",
          scrollTrigger: { trigger: el, start: "top 75%", end: "center 40%", scrub: 0.4 },
        });
        gsap.fromTo(".ab-word > span", { yPercent: 105 }, {
          yPercent: 0, duration: 0.8, ease: "expo.out", stagger: 0.025,
          scrollTrigger: { trigger: ".ab-name", start: "top 85%" },
        });
        gsap.fromTo(".ab-name", { scale: 1.04 }, {
          scale: 0.97, ease: "none",
          scrollTrigger: { trigger: ".ab-name", start: "top bottom", end: "bottom top", scrub: true },
        });
        if (portrait) gsap.fromTo(".ab-cutout", { yPercent: 12 }, {
          yPercent: -6, ease: "none",
          scrollTrigger: { trigger: ".ab-name", start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".ab-lead .line > span").forEach((line, i) => {
          gsap.fromTo(line, { yPercent: 110 }, {
            yPercent: 0, duration: 0.8, delay: i * 0.06, ease: "expo.out",
            scrollTrigger: { trigger: ".ab-lead", start: "top 80%" },
          });
        });
        gsap.fromTo(".ab-reveal", { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.04, ease: "power3.out",
          scrollTrigger: { trigger: ".ab-grid", start: "top 85%" },
        });
        gsap.fromTo(".ab-portrait-media", { scale: 1.25 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: ".ab-portrait", start: "top bottom", end: "bottom 40%", scrub: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, [portrait]);

  return (
    <section id="about" ref={root} className="about" aria-labelledby="about-title">
      <svg className="ab-scribble ab-scribble-a" viewBox="0 0 220 120" aria-hidden="true" focusable="false"><path d="M10 80c20-60 40-60 40 0s30 40 40-10 30-50 40 0 30 50 40-10 30-40 40 10" /></svg>
      <svg className="ab-scribble ab-scribble-b" viewBox="0 0 220 120" aria-hidden="true" focusable="false"><path d="M10 60c20-50 40-50 40 10s30 30 40-20 30-40 40 10 30 40 40-20" /></svg>

      <div className={`ab-name ${portrait ? "has-portrait" : ""}`} aria-hidden="true">
        <p className="ab-name-row">
          {[site.firstName, site.lastName].map(word => (
            <span key={word} className="ab-word">{word.toUpperCase().split("").map((l, i) => <span key={i}>{l}</span>)}</span>
          ))}
        </p>
        {portrait && <Image className="ab-cutout" src={portrait} alt="" width={900} height={1100} sizes="(max-width: 800px) 70vw, 36vw" priority={false} />}
      </div>

      <div className="container ab-flow">
        <svg className="ab-stroke" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path pathLength={1} d="M-90 70C180 -50 500 -20 540 130C570 240 450 290 320 340S140 600 210 1090" />
        </svg>
        <h2 id="about-title" className="ab-lead">
          <span className="line"><span>Building Real</span></span>
          <span className="line"><span>Mobile Products</span></span>
        </h2>

        <div className="ab-grid">
          <figure className="ab-portrait ab-reveal">
            {portrait ? (
              <Image className="ab-portrait-media" src={portrait} alt={`Portrait of ${site.name}`} fill sizes="(max-width: 800px) 90vw, 30vw" />
            ) : (
              <div className="ab-portrait-media ab-monogram" role="img" aria-label={`${site.name} monogram`}>
                <span>{site.firstName[0]}{site.lastName[0]}</span>
              </div>
            )}
            <figcaption><span>{site.name}</span><span><LocalTime /> IST · {site.location}</span></figcaption>
          </figure>

          <div className="ab-body">
            <p className="ab-reveal ab-bio"><strong>{site.name}</strong> is a {site.role} and UI/UX Designer building real-world mobile products at {site.company}.</p>
            <p className="ab-reveal ab-bio">He designs every screen before he codes it, so the app that ships feels exactly like the one that was imagined: fast, clear and calm to use.</p>

            <p className="ab-label ab-reveal">Services</p>
            <ul className="ab-services">
              {services.map(s => (
                <li key={s.title} className="ab-reveal"><h3>{s.title}</h3><p>{s.body}</p></li>
              ))}
            </ul>

            <p className="ab-label ab-reveal">Stack</p>
            <ul className="ab-stack ab-reveal" aria-label="Tech stack">
              {techStack.map(t => <li key={t.name}>{t.name}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
