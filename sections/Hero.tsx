import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";
import UIShowreel from "@/components/UIShowreel";

export default function Hero() {
  return <section id="home" className="hero">
    <div className="container">
      <div className="hero-meta" aria-hidden="true"><span>Portfolio — 2026</span><span>Flutter / UI·UX / Full stack</span><span>Based in {site.location}</span></div>
      <h1 className="hero-name"><span>Mrityunjay</span><span>Mishra<i className="hero-star" aria-hidden="true">✱</i></span></h1>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-tagline">Great apps. <em>Good energy.</em> Built with care.</p>
          <p className="hero-intro">Flutter developer at <strong>{site.company}</strong>. I design and build mobile apps end to end, from the first Figma frame to the last pixel of the release build.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">See the work <ArrowDown size={17} /></a><a className="button button-outline" href="#resume">Résumé <ArrowUpRight size={17} /></a></div>
        </div>
        <UIShowreel />
      </div>
    </div>
    <div className="marquee" aria-hidden="true"><div className="marquee-track">{Array.from({ length: 2 }).map((_, k) => <span key={k}>{["Flutter", "Dart", "Firebase", "Riverpod", "Bloc", "Figma", "REST APIs", "Node.js", "UI/UX", "Motion"].map(t => <span key={t}>{t}<b>✱</b></span>)}</span>)}</div></div>
  </section>;
}
