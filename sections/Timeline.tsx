import { BriefcaseBusiness, Flame, Milestone, Palette, Rocket } from "lucide-react";
import { timeline } from "@/lib/data";
const icons = [Flame, Palette, BriefcaseBusiness, Rocket];
export default function Timeline() {
  return <section id="timeline" className="section container journey-section"><div data-reveal><p className="eyebrow"><Milestone size={13} aria-hidden="true" /> The road so far</p><h2>Always a work <em>in progress.</em></h2></div><ol className="journey">{timeline.map((item, i) => { const Icon = icons[i]; return <li key={item.title} data-reveal style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}><span className="journey-node"><Icon size={16} /></span><span className="eyebrow">{item.year}</span><h3>{item.title}</h3><p>{item.body}</p></li>; })}</ol></section>;
}
