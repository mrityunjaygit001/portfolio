import { ArrowDown, ArrowUpRight, Code2, PenTool, Layers, Sparkles, MapPin, BriefcaseBusiness, Zap } from "lucide-react";
import { site } from "@/lib/data";
import UIShowreel from "@/components/UIShowreel";

export default function Hero() {
  return <section id="home" className="hero container">
    <div className="hero-copy">
      <p className="hero-label"><span className="status-dot" /> Available for new projects <Sparkles size={13} aria-hidden="true" /></p>
      <p className="hero-name">Hi, I’m <span className="gradient-text">{site.name}</span></p>
      <h1>Great apps.<br /><em>Good energy.</em><br />Built with care<span className="headline-dot">.</span></h1>
      <p className="hero-intro">A <strong>Flutter developer & UI/UX designer</strong> in India. I turn ideas into colorful, intuitive mobile experiences, from the first design to the final interaction.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore projects <ArrowDown size={17} /></a><a className="button button-outline" href="#resume">View résumé <ArrowUpRight size={17} /></a></div>
      <ul className="hero-specialties" aria-label="Specialties"><li><Code2 size={15} /> Flutter & Dart</li><li><PenTool size={15} /> UI/UX design</li><li><Layers size={15} /> Full stack</li></ul>
      <dl className="hero-stats">
        <div><dt><BriefcaseBusiness size={15} /> Experience</dt><dd>{site.experience}</dd></div>
        <div><dt><Zap size={15} /> Currently at</dt><dd>{site.company}</dd></div>
        <div><dt><MapPin size={15} /> Based in</dt><dd>{site.location}</dd></div>
      </dl>
    </div>
    <div className="hero-visual"><UIShowreel /></div>
    <div className="hero-bottom"><span>From a good idea to a great experience</span><a href="#projects">Scroll to explore <ArrowDown size={13} /></a><span>Design + code + a little play</span></div>
  </section>;
}
