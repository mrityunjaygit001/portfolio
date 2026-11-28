import { ArrowDown, ArrowUpRight, Code2, PenTool, Layers } from "lucide-react";
import { site } from "@/lib/data";
import UIShowreel from "@/components/UIShowreel";

export default function Hero() {
  return <section id="home" className="hero container">
    <div className="hero-copy">
      <p className="eyebrow hero-label"><span className="status-dot" /> FLUTTER DEVELOPER & UI/UX DESIGNER</p>
      <h1>Great apps.<br /><em>Good energy.</em><br />Built with care<span className="headline-dot">.</span></h1>
      <p className="hero-intro">I’m <strong>{site.name}</strong>, a Flutter developer in India. I turn ideas into colorful, intuitive mobile experiences—from the first design to the final interaction.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore projects <ArrowDown size={17} /></a><a className="button button-outline" href="#resume">View résumé <ArrowUpRight size={17} /></a></div>
      <div className="hero-specialties"><span><Code2 size={15} /> Flutter & Dart</span><span><PenTool size={15} /> UI/UX design</span><span><Layers size={15} /> Full stack</span></div>
      <div className="hero-note"><span className="tiny-mark">↳</span><div>Currently building at <strong>{site.company}</strong><span>Thoughtful interfaces. Solid engineering.</span></div></div>
    </div>
    <UIShowreel />
    <div className="hero-bottom"><span>FROM A GOOD IDEA TO A GREAT EXPERIENCE</span><a href="#projects">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>DESIGN + CODE + A LITTLE PLAY</span></div>
  </section>;
}
