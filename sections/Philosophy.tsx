import { philosophy } from "@/lib/data";
export default function Philosophy() {
  return <section id="philosophy" className="section philosophy-section"><div className="container"><p className="eyebrow">A FEW THINGS I BELIEVE</p><h2>Good software feels simple.<br /><em>That takes care.</em></h2><div className="principle-grid">{philosophy.map((item, i) => <article key={item.title}><span className="eyebrow">0{i + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></div></section>;
}
