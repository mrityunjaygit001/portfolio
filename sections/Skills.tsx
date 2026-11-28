import { ArrowUpRight, Code2, Layers, PenTool } from "lucide-react";
import Label from "@/components/Label";
import { techStack } from "@/lib/data";
const capabilities = [
  { icon: Code2, title: "Mobile engineering", body: "Flutter and Dart interfaces with reusable components, deliberate state management, and layouts that adapt.", tags: ["Flutter", "Dart", "Riverpod", "Bloc"] },
  { icon: PenTool, title: "Interface design", body: "From Figma exploration to the finished screen. Typography, hierarchy, and useful interaction come first.", tags: ["Figma", "UI/UX", "Responsive design"] },
  { icon: Layers, title: "Connected products", body: "The services behind the screen: authentication, real-time data, API integration, and local storage.", tags: ["Firebase", "REST APIs", "Node.js", "Git"] },
];
export default function Skills() {
  return <section id="skills" className="section expertise-section"><div className="container">
    <Label n="02">Skills & tools</Label><div className="section-heading"><div><h2>Creative thinking. <em>Practical skills.</em></h2></div><p>Flutter, design, and the services behind the screen.<br />A toolkit built around making useful things.</p></div>
    <div className="capability-grid">{capabilities.map(({icon: Icon, title, body, tags}, i) => <article key={title}><div className="capability-top"><Icon size={25} strokeWidth={1.4}/><span>0{i + 1}</span></div><h3>{title}</h3><p>{body}</p><ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul></article>)}</div>
    <details id="stack" className="toolkit-details"><summary>Inside my everyday toolkit <span>View all tools +</span></summary><div className="stack-groups">{["Core", "Backend", "State", "Design", "Tools"].map(group => <div key={group}><h3>{group}</h3><p>{techStack.filter(tool => tool.group === group).map(tool => tool.name).join(" · ")}</p></div>)}</div></details>
    <div className="skill-resume-link"><span>The experience behind the toolkit.</span><a className="text-link" href="#resume">Explore my résumé <ArrowUpRight size={17} /></a></div>
  </div></section>;
}
