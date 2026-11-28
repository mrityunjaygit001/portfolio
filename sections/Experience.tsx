import { site } from "@/lib/data";
import Label from "@/components/Label";
const points = ["Building and shipping production Flutter applications", "Translating Figma designs into responsive, animated UI", "Integrating REST APIs, Firebase, and push notifications", "Profiling rendering performance and improving responsiveness"];
export default function Experience() {
  return <section id="experience" className="section container experience-section">
    <Label n="04">Experience</Label>
    <div className="experience-grid">
      <div><h2>Learning by <em>building.</em></h2><p className="section-description">Real products. Real constraints. Better decisions with every release.</p></div>
      <article className="experience-card">
        <div className="experience-row"><span className="experience-years">2025 — Now</span><div><h3>Flutter Developer</h3><p className="company">{site.company} · {site.location}</p></div><span className="experience-badge">Current</span></div>
        <p>Working across the product lifecycle, from translating designs into mobile interfaces to integrating the services behind them.</p>
        <ol className="experience-list">{points.map(point => <li key={point}>{point}</li>)}</ol>
      </article>
    </div>
  </section>;
}
