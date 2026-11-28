"use client";
import { useState } from "react";
import { ArrowUpRight, Copy, Check, Mail, MapPin, Send } from "lucide-react";
import { site } from "@/lib/data";
export default function Contact() {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);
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
  return <section id="contact" className="section contact-section"><div className="container contact-grid">
    <div data-reveal><p className="eyebrow"><span className="status-dot" /> Let’s make something useful</p><h2>Your next idea.<br /><em>Our next conversation.</em></h2><p>Have a product in mind, a tricky interface, or a role that sounds like a fit? I’d love to hear about it.</p><div className="email-row"><Mail size={18} aria-hidden="true" className="email-icon" /><a href={`mailto:${site.email}`}>{site.email}</a><button className="icon-button" type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={18} /> : <Copy size={18} />}</button></div><a className="text-link" href={`mailto:${site.email}?subject=Resume%20request`}>Request my résumé <ArrowUpRight size={17} /></a><p className="contact-note"><MapPin size={13} aria-hidden="true" /> Based in India · Open to projects and opportunities</p></div>
    <form className="spotlight" onSubmit={submit} data-reveal><div className="form-row"><label htmlFor="name">Your name<input id="name" name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={100} /></label><label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254} /></label></div><label htmlFor="message">What are you working on?<textarea id="message" name="message" placeholder="A little about your idea, team, or project…" rows={5} required maxLength={4000} /></label><div className="form-footer"><button className="button button-primary" type="submit">Create email draft <Send size={16} /></button><span>Opens your email app.<br />You review and send.</span></div><p className="form-status" role="status">{status}</p></form>
  </div></section>;
}
