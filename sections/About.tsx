import { ArrowUpRight, Code2, MapPin, PenTool, UserRound } from "lucide-react";
import { site } from "@/lib/data";
export default function About() {
  return <section id="about" className="section container about-section">
    <div className="about-art spotlight" aria-hidden="true" data-reveal>
      <span className="eyebrow">The person behind the pixels</span>
      <span className="about-name"><span>Mrityunjay</span><span className="gradient-text">Mishra.</span></span>
      <div className="about-chips"><span><Code2 size={14} /> Engineering</span><span><PenTool size={14} /> Design</span><span><MapPin size={14} /> India</span></div>
    </div>
    <div className="about-copy" data-reveal><p className="eyebrow"><UserRound size={13} aria-hidden="true" /> 03 / A little about me</p><h2>An engineer’s mind.<br /><em>A designer’s eye.</em></h2><p>I’m {site.name}, a Flutter developer at {site.company}. I enjoy the space between how a product works and how it feels.</p><p>My work starts with understanding the interface, then connecting the details: reusable components, state management, APIs, and the small interactions that make an app easier to use.</p><p>Over {site.experience.toLowerCase()} of professional experience, I’ve worked across mobile development, UI design, Firebase integrations, and store releases.</p><a className="text-link" href="#contact">Get to know me <ArrowUpRight size={17} /></a></div>
  </section>;
}
