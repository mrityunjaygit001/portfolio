import { ArrowUpRight, Gauge, Palette, Server, Smartphone } from "lucide-react";
import Label from "@/components/Label";
const offerings = [
  { icon: Smartphone, title: "Flutter app development", body: "iOS and Android applications, from the first screen to store release." },
  { icon: Palette, title: "UI/UX design", body: "Clear interfaces, reusable design systems, and prototypes ready for development." },
  { icon: Server, title: "Full stack solutions", body: "APIs, Firebase integrations, and the dashboards behind your product." },
  { icon: Gauge, title: "Performance optimization", body: "Profiling, smoother rendering, and more responsive app experiences." },
];
export default function Services() {
  return <section id="services" className="section container services-section">
    <Label n="05">Working together</Label>
    <div className="services-head"><h2>From the first idea <em>to the finer details.</em></h2><a className="text-link" href="#contact">Tell me what you’re building <ArrowUpRight size={17} /></a></div>
    <ul className="service-list">{offerings.map(({ icon: Icon, title, body }, i) => <li key={title}><span className="service-num">0{i + 1}</span><h3>{title}</h3><p>{body}</p><Icon className="service-icon" size={26} strokeWidth={1.5} aria-hidden="true" /></li>)}</ul>
  </section>;
}
