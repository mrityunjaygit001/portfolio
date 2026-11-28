import { timeline } from "@/lib/data";
import Label from "@/components/Label";
export default function Timeline() {
  return <section id="timeline" className="section container journey-section">
    <Label>The road so far</Label>
    <h2>Always a work <em>in progress.</em></h2>
    <ol className="journey">{timeline.map(item => <li key={item.title}><span className="journey-year">{item.year}</span><h3>{item.title}</h3><p>{item.body}</p></li>)}</ol>
  </section>;
}
