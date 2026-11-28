import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";
import Label from "@/components/Label";
export default function About() {
  return <section id="about" className="section container about-section">
    <Label n="03">About</Label>
    <div className="about-grid">
      <div className="about-art" aria-hidden="true">
        <span className="about-art-top"><span>Fig. 01</span><span>Engineer × Designer</span></span>
        <span className="about-initials">MM</span>
        <span className="about-art-bottom"><span>Mrityunjay Mishra</span><span>IN ↗</span></span>
      </div>
      <div className="about-copy"><h2>An engineer’s mind. <em>A designer’s eye.</em></h2><p className="about-lead">I’m {site.name}, a Flutter developer at {site.company}. I enjoy the space between how a product works and how it feels.</p><p>My work starts with understanding the interface, then connecting the details: reusable components, state management, APIs, and the small interactions that make an app easier to use.</p><p>Over {site.experience.toLowerCase()} of professional experience, I’ve worked across mobile development, UI design, Firebase integrations, and store releases.</p><a className="text-link" href="#contact">Get to know me <ArrowUpRight size={17} /></a></div>
    </div>
  </section>;
}
