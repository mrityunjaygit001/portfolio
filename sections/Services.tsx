import { ArrowUpRight, Gauge, Handshake, Palette, Server, Smartphone } from "lucide-react";
const offerings = [
  { icon: Smartphone, title: "Flutter app development", body: "iOS and Android applications, from the first screen to store release." },
  { icon: Palette, title: "UI/UX design", body: "Clear interfaces, reusable design systems, and prototypes ready for development." },
  { icon: Server, title: "Full stack solutions", body: "APIs, Firebase integrations, and the dashboards behind your product." },
  { icon: Gauge, title: "Performance optimization", body: "Profiling, smoother rendering, and more responsive app experiences." },
];
export default function Services() {
  return <section id="services" className="section container services-section"><div data-reveal><p className="eyebrow"><Handshake size={13} aria-hidden="true" /> 05 / Working together</p><h2>From the first idea<br /><em>to the finer details.</em></h2><a className="text-link" href="#contact">Tell me what you’re building <ArrowUpRight size={17} /></a></div><div className="service-list">{offerings.map(({ icon: Icon, title, body }, i) => <article className="spotlight" key={title} data-reveal style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}><span className="service-icon"><Icon size={22} strokeWidth={1.6} /></span><div><h3>{title}</h3><p>{body}</p></div><span className="service-num">0{i + 1}</span></article>)}</div></section>;
}
