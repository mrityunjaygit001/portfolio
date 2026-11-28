import { philosophy } from "@/lib/data";
import Label from "@/components/Label";
export default function Philosophy() {
  return <section id="philosophy" className="section philosophy-section"><div className="container">
    <Label>A few things I believe</Label>
    <h2>Good software feels simple. <em>That takes care.</em></h2>
    <div className="principle-grid">{philosophy.map((item, i) => <article key={item.title}><span className="principle-n">0{i + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
  </div></section>;
}
