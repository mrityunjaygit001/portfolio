import { ArrowDownToLine, ArrowUpRight, FileText } from "lucide-react";
import { site } from "@/lib/data";

export default function Resume() {
  return <section id="resume" className="section resume-section" aria-labelledby="resume-heading">
    <div className="container resume-grid">
      <div className="resume-copy" data-reveal>
        <p className="eyebrow"><FileText size={13} aria-hidden="true" /> The short version / Résumé</p>
        <h2 id="resume-heading">The person.<br />The skills.<br /><em>The full picture.</em></h2>
        <p>Looking for a Flutter developer who cares about the interface as much as the implementation? Here’s my experience at a glance.</p>
        <div className="resume-actions">
          {site.resumeUrl ? <><a className="button button-primary" href={site.resumeUrl} target="_blank" rel="noopener noreferrer">View résumé PDF <ArrowUpRight size={17} /></a><a className="text-link" href={site.resumeUrl} download>Download PDF <ArrowDownToLine size={17} /></a></> : <><span className="resume-pending"><FileText size={16} /> PDF coming soon</span><a className="text-link" href={`mailto:${site.email}?subject=Resume%20request`}>Request my résumé <ArrowUpRight size={17} /></a></>}
        </div>
        <p className="resume-note">{site.resumeUrl ? "Read online or save a copy for later." : "Explore the profile below. The downloadable résumé will be added here."}</p>
      </div>
      <article className="resume-document spotlight" aria-label="Résumé overview" data-reveal>
        <div className="resume-document-top"><span>CURRICULUM VITAE</span><FileText size={20} /></div>
        <h3>{site.name}</h3><p className="resume-role">Flutter Developer & UI/UX Designer</p>
        <p className="resume-location">{site.location} · {site.experience} of professional experience</p>
        <div className="resume-block"><h4>01 / EXPERIENCE</h4><div><strong>Flutter Developer</strong><span>{site.company} · 2025–Present</span><p>Mobile interfaces, REST APIs, Firebase integrations, and application performance.</p></div></div>
        <div className="resume-block"><h4>02 / CORE SKILLS</h4><ul className="tags">{["Flutter", "Dart", "Firebase", "REST APIs", "Figma", "UI/UX", "Riverpod", "Bloc"].map(skill => <li key={skill}>{skill}</li>)}</ul></div>
        <div className="resume-block"><h4>03 / SELECTED WORK</h4><p>Aurora Wallet · Nimbus Health<br />Orbit Commerce · Pulse Fitness</p></div>
        <a className="resume-email" href={`mailto:${site.email}`}>{site.email} <ArrowUpRight size={15} /></a>
      </article>
    </div>
    {site.resumeUrl && <div className="container"><details className="resume-embed"><summary>Read the PDF on this page</summary><iframe src={site.resumeUrl} title="Mrityunjay Mishra résumé PDF" loading="lazy" /><p><a href={site.resumeUrl}>Open the résumé directly if your browser cannot display the PDF.</a></p></details></div>}
  </section>;
}
