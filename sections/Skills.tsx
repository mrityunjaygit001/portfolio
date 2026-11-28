import { ArrowUpRight, Code2, Layers, PenTool, Sparkles, Wrench } from "lucide-react";
import { techStack } from "@/lib/data";
const capabilities = [
  { icon: Code2, title: "Mobile engineering", body: "Flutter and Dart interfaces with reusable components, deliberate state management, and layouts that adapt.", tags: ["Flutter", "Dart", "Riverpod", "Bloc"] },
  { icon: PenTool, title: "Interface design", body: "From Figma exploration to the finished screen. Typography, hierarchy, and useful interaction come first.", tags: ["Figma", "UI/UX", "Responsive design"] },
  { icon: Layers, title: "Connected products", body: "The services behind the screen: authentication, real-time data, API integration, and local storage.", tags: ["Firebase", "REST APIs", "Node.js", "Git"] },
];
export default function Skills() {
  return <section id="skills" className="section expertise-section"><div className="container">
    <div className="section-heading" data-reveal><div><p className="eyebrow"><Sparkles size={13} aria-hidden="true" /> 02 / Skills & technologies</p><h2>Creative thinking.<br /><em>Practical skills.</em></h2></div><p>Flutter, design, and the services behind the screen.<br />A toolkit built around making useful things.</p></div>
    <div className="capability-grid">{capabilities.map(({icon: Icon, title, body, tags}, i) => <article className="spotlight" key={title} data-reveal style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}><div className="capability-top"><Icon size={25} strokeWidth={1.4}/><span>0{i + 1}</span></div><h3>{title}</h3><p>{body}</p><ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul></article>)}</div>
    <details id="stack" className="toolkit-details"><summary><span className="toolkit-title"><Wrench size={16} aria-hidden="true" /> Inside my everyday toolkit</span> <span>View all tools +</span></summary><div className="stack-groups">{["Core", "Backend", "State", "Design", "Tools"].map(group => <div key={group}><h3>{group}</h3><ul className="tags">{techStack.filter(tool => tool.group === group).map(tool => <li key={tool.name}>{tool.name}</li>)}</ul></div>)}</div></details>
    <div className="skill-resume-link"><span>The experience behind the toolkit.</span><a className="text-link" href="#resume">Explore my résumé <ArrowUpRight size={17} /></a></div>
  </div></section>;
}
