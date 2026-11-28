import { ArrowUpRight } from "lucide-react";
const offerings = [
  ["Flutter app development", "iOS and Android applications, from the first screen to store release."],
  ["UI/UX design", "Clear interfaces, reusable design systems, and prototypes ready for development."],
  ["Full stack solutions", "APIs, Firebase integrations, and the dashboards behind your product."],
  ["Performance optimization", "Profiling, smoother rendering, and more responsive app experiences."],
];
export default function Services() {
  return <section id="services" className="section container services-section"><div><p className="eyebrow">05 / WORKING TOGETHER</p><h2>From the first idea<br /><em>to the finer details.</em></h2><a className="text-link" href="#contact">Tell me what you’re building <ArrowUpRight size={17} /></a></div><div className="service-list">{offerings.map(([title, body], i) => <article key={title}><span className="eyebrow">0{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>;
}
