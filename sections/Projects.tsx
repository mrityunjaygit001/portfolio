import { ArrowUpRight, FolderKanban, Plus } from "lucide-react";
import { projects, site } from "@/lib/data";
import ProjectPreview from "@/components/ProjectPreview";

const stories = [
  { problem: "Make everyday payments and balances easy to understand.", focus: "Biometric authentication, state management, and clear feedback for financial actions.", approach: "A Flutter interface backed by Firebase, with Riverpod managing application state.", result: "A wallet experience bringing authentication, balance views, and animated charts together." },
  { problem: "Bring consultations and health information into one mobile experience.", focus: "Real-time consultations alongside an offline-first architecture.", approach: "Flutter and Bloc for the interface and state, with REST services and WebRTC for consultations.", result: "A telehealth application with a shared design system and connected consultation flow." },
  { problem: "Connect product discovery, checkout, and store management.", focus: "Product transitions, payment integration, and an administration dashboard.", approach: "A Flutter storefront connected to Node.js and Firebase, with Stripe for payments.", result: "A full-stack shopping experience spanning the customer interface and admin tools." },
  { problem: "Help people keep track of workouts and see their progress.", focus: "Gesture-driven navigation and syncing fitness information across platforms.", approach: "Flutter and Dart for the UI, SQLite for local data, and health-platform integrations.", result: "A workout tracker with progress rings and Apple Health / Google Fit sync." },
];
export default function Projects() {
  return <section id="projects" className="section work-section"><div className="container">
    <div className="section-heading" data-reveal><div><p className="eyebrow"><FolderKanban size={13} aria-hidden="true" /> 01 / Selected Flutter projects</p><h2>Different ideas.<br /><em>The same attention to detail.</em></h2></div><p>Four projects. Four different worlds.<br />Explore the interfaces and the thinking behind them.</p></div>
    <div className="project-grid">{projects.map((project, index) => <article id={`project-${project.title.toLowerCase().replaceAll(" ", "-")}`} className="project spotlight" key={project.title} data-reveal style={{ "--delay": `${(index % 2) * 100}ms` } as React.CSSProperties}>
      <ProjectPreview kind={index} />
      <div className="project-heading"><div><p className="eyebrow">0{index + 1} / {project.tag}</p><h3>{project.title}</h3></div><a className="round-arrow" href={`mailto:${site.email}?subject=${encodeURIComponent(`Tell me about ${project.title}`)}`} aria-label={`Ask about ${project.title}`}><ArrowUpRight size={23} /></a></div>
      <p className="project-description">{project.description}</p><ul className="tags" aria-label={`${project.title} technologies`}>{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
      <details className="project-details"><summary>Explore the project <Plus size={17} /></summary><dl><dt>The problem</dt><dd>{stories[index].problem}</dd><dt>Technical focus</dt><dd>{stories[index].focus}</dd><dt>The approach</dt><dd>{stories[index].approach}</dd><dt>The result</dt><dd>{stories[index].result}</dd><dt>Role & contribution</dt><dd>Project-specific ownership details are not published yet. Get in touch for a walkthrough.</dd></dl><p className="project-availability">Demo and source links are not published yet.</p></details>
    </article>)}</div>
  </div></section>;
}
