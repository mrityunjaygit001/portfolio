"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { site } from "@/lib/data";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(".ct-big .line > span", { yPercent: 110 }, {
          yPercent: 0, duration: 0.85, stagger: 0.07, ease: "expo.out",
          scrollTrigger: { trigger: ".ct-big", start: "top 82%" },
        });
        gsap.fromTo(".ct-reveal", { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power3.out",
          scrollTrigger: { trigger: ".ct-grid", start: "top 85%" },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setStatus("Email address copied.");
    } catch {
      setCopied(false);
      setStatus("Could not copy automatically. Select the email address above to copy it.");
    }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    if (!name || !message) { setStatus("Please enter your name and a message."); return; }
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)}`;
    setStatus("Your email app has been requested. Review and send the draft there. If it didn’t open, copy my email address above.");
  }

  return (
    <section id="contact" ref={root} className="contact" aria-labelledby="contact-title">
      <div className="container">
        <p className="eyebrow eyebrow-dark">Contact</p>
        <h2 id="contact-title" className="ct-big">
          <span className="line"><span>Let’s build</span></span>
          <span className="line"><span><em>something real.</em></span></span>
        </h2>
        <div className="ct-grid">
          <div className="ct-info">
            <p className="ct-reveal">Have a product in mind, a tricky interface, or a role that sounds like a fit? I’d love to hear about it.</p>
            <div className="ct-email ct-reveal">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <button className="ct-copy" type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}</button>
            </div>
            <ul className="ct-facts ct-reveal">
              <li><small>Based in</small>{site.location}</li>
              <li><small>Currently</small>{site.role}, {site.company}</li>
              <li><small>Résumé</small>{site.resumeUrl
                ? <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer">View PDF <ArrowUpRight size={14} aria-hidden="true" /></a>
                : <a href={`mailto:${site.email}?subject=Resume%20request`}>Request by email <ArrowUpRight size={14} aria-hidden="true" /></a>}</li>
            </ul>
          </div>
          <form className="ct-form ct-reveal" onSubmit={submit}>
            <div className="ct-row">
              <label htmlFor="name">Your name<input id="name" name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={100} /></label>
              <label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254} /></label>
            </div>
            <label htmlFor="message">What are you working on?<textarea id="message" name="message" placeholder="A little about your idea, team, or project…" rows={4} required maxLength={4000} /></label>
            <div className="ct-submit">
              <button className="btn btn-yellow" type="submit">Create email draft <ArrowUpRight size={16} aria-hidden="true" /></button>
              <span>Opens your email app. You review and send.</span>
            </div>
            <p className="ct-status" role="status">{status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
