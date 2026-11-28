"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FileText, FolderKanban, Menu, Sparkles, UserRound, X } from "lucide-react";
const links = [
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "Skills", href: "#skills", icon: Sparkles },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Résumé", href: "#resume", icon: FileText },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(`#${entry.target.id}`); });
    }, { rootMargin: "-15% 0px -55% 0px" });
    ["home", "projects", "about", "skills", "experience", "resume", "contact"].forEach(id => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const onOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 800px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);
  return <header className="site-header" ref={header} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <nav className="container navigation" aria-label="Main navigation">
      <a className="brand" href="#home" aria-label="Mrityunjay Mishra, home" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">MM</span><span className="brand-name">Mrityunjay <b>Mishra</b></span></a>
      <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation-links" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <div id="navigation-links" className={`nav-links ${open ? "is-open" : ""}`}>
        {links.map(({ href, label, icon: Icon }) => <a key={href} href={href} aria-current={active === href ? "location" : undefined} onClick={() => setOpen(false)}><Icon size={15} aria-hidden="true" />{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={16} /></a>
      </div>
    </nav>
  </header>;
}
