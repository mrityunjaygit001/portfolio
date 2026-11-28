"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Moon, Sun, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/data";
import LocalTime from "@/components/LocalTime";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

type Theme = "light" | "dark";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}
function subscribeTheme(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as Theme);
  const [active, setActive] = useState("");
  const menuBtn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(`#${e.target.id}`); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["home", "intro", "craft", "about", "work", "journey", "contact"].forEach(id => {
      const s = document.getElementById(id);
      if (s) io.observe(s);
    });
    return () => io.disconnect();
  }, []);

  // Menu open/close: reveal animation, scroll lock, Escape, focus handling.
  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    window.dispatchEvent(new CustomEvent("scroll-lock", { detail: open }));
    if (!open) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      gsap.fromTo(el, { clipPath: "circle(0% at calc(100% - 60px) 40px)" }, { clipPath: "circle(150% at calc(100% - 60px) 40px)", duration: 0.6, ease: "expo.inOut" });
      gsap.fromTo(el.querySelectorAll(".menu-link"), { yPercent: 110 }, { yPercent: 0, duration: 0.7, stagger: 0.045, ease: "expo.out", delay: 0.15 });
    }
    el.querySelector<HTMLElement>(".menu-link a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); }
      if (e.key === "Tab") {
        const f = Array.from(el.querySelectorAll<HTMLElement>("a, button"));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage blocked: theme still applies for this visit */ }
  }

  const close = (restore = false) => { setOpen(false); if (restore) menuBtn.current?.focus(); };

  return (
    <>
      <header className={`nav ${hidden && !open ? "is-hidden" : ""}`}>
        <a className="nav-brand nav-pill" href="#home" aria-label={`${site.name}, back to top`}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 18a9 9 0 0 1 18 0M7 18a5 5 0 0 1 10 0M11 18a1 1 0 0 1 2 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <span>{site.firstName.toUpperCase()}</span>
        </a>
        <nav className="nav-links nav-pill" aria-label="Main navigation">
          {links.map(l => <a key={l.href} href={l.href} aria-current={active === l.href ? "location" : undefined}>{l.label}</a>)}
        </nav>
        <div className="nav-actions">
          <button type="button" className="nav-pill nav-theme" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}<span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <a className="nav-pill nav-talk" href="#contact">Let’s talk <ArrowUpRight size={14} aria-hidden="true" /></a>
          <button ref={menuBtn} type="button" className="nav-pill nav-menu" aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(o => !o)}>
            <span>Menu</span><i aria-hidden="true" /><i aria-hidden="true" />
          </button>
        </div>
      </header>

      <div id="site-menu" ref={menu} className="menu" role="dialog" aria-modal="true" aria-label="Site menu" hidden={!open}>
        <button type="button" className="menu-close" onClick={() => close(true)} aria-label="Close menu"><X size={22} aria-hidden="true" /></button>
        <ul className="menu-links">
          {[{ label: "Home", href: "#home" }, ...links].map((l, i) => (
            <li key={l.href} className="menu-link-wrap"><span className="menu-link"><a href={l.href} onClick={() => close()}><sup aria-hidden="true">{String(i + 1).padStart(2, "0")}</sup>{l.label}</a></span></li>
          ))}
        </ul>
        <div className="menu-foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.location} · <LocalTime /> IST</span>
        </div>
      </div>
    </>
  );
}
