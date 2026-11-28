import { timeline } from "@/lib/data";
export default function Timeline() {
  return <section id="timeline" className="section container journey-section"><p className="eyebrow">THE ROAD SO FAR</p><h2>Always a work <em>in progress.</em></h2><ol className="journey">{timeline.map(item => <li key={item.title}><span className="eyebrow">{item.year}</span><h3>{item.title}</h3><p>{item.body}</p></li>)}</ol></section>;
}
