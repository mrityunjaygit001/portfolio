import { Eye, Gem, Lightbulb, WandSparkles, Zap } from "lucide-react";
import { philosophy } from "@/lib/data";
const icons = [Eye, WandSparkles, Zap, Gem];
export default function Philosophy() {
  return <section id="philosophy" className="section philosophy-section"><div className="container"><div data-reveal><p className="eyebrow"><Lightbulb size={13} aria-hidden="true" /> A few things I believe</p><h2>Good software feels simple.<br /><em>That takes care.</em></h2></div><div className="principle-grid">{philosophy.map((item, i) => { const Icon = icons[i]; return <article className="spotlight" key={item.title} data-reveal style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}><div className="principle-top"><span className="principle-icon"><Icon size={20} strokeWidth={1.6} /></span><span className="eyebrow">0{i + 1}</span></div><h3>{item.title}</h3><p>{item.body}</p></article>; })}</div></div></section>;
}
