import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";
export default function About() {
  return <section id="about" className="section container about-section">
    <div className="about-art" aria-hidden="true"><span className="eyebrow">THE PERSON BEHIND THE PIXELS</span><span className="monogram">m<span>.</span></span><div><span>ENGINEERING × DESIGN</span><span>INDIA ↗</span></div></div>
    <div className="about-copy"><p className="eyebrow">03 / A LITTLE ABOUT ME</p><h2>An engineer’s mind.<br /><em>A designer’s eye.</em></h2><p>I’m {site.name}, a Flutter developer at {site.company}. I enjoy the space between how a product works and how it feels.</p><p>My work starts with understanding the interface, then connecting the details: reusable components, state management, APIs, and the small interactions that make an app easier to use.</p><p>Over {site.experience.toLowerCase()} of professional experience, I’ve worked across mobile development, UI design, Firebase integrations, and store releases.</p><a className="text-link" href="#contact">Get to know me <ArrowUpRight size={17} /></a></div>
  </section>;
}
