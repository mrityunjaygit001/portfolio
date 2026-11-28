import { ArrowUp, Heart, Mail } from "lucide-react";
import { site } from "@/lib/data";
export default function Footer() {
  return <footer className="footer-wrap"><div className="container footer">
    <a className="footer-name" href="#home"><span className="brand-mark" aria-hidden="true">MM</span><span>{site.name}<small>Flutter developer & UI/UX designer</small></span></a>
    <span className="footer-made">© {new Date().getFullYear()} · Made with <Heart size={13} aria-label="love" /> in {site.location}</span>
    <div className="footer-links"><a className="text-link" href={`mailto:${site.email}`}><Mail size={15} /> Email</a><a className="text-link" href="#home">Back to top <ArrowUp size={15} /></a></div>
  </div></footer>;
}
