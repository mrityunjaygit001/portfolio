"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowRight, Mail, Terminal } from "lucide-react";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { site } from "@/lib/data";
import Magnetic from "@/components/ui/Magnetic";
import Aurora from "@/components/backgrounds/Aurora";

const HeroOrb = dynamic(() => import("@/components/three/HeroOrb"), {
  ssr: false,
});

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 36, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: EASE },
  },
};

const roles = ["Flutter Developer", "Full Stack Developer", "UI/UX Designer"];
const longestRole = roles.reduce((a, b) => (b.length > a.length ? b : a));

const socials = [
  { icon: FiGithub, href: site.github, label: "GitHub" },
  { icon: FiLinkedin, href: site.linkedin, label: "LinkedIn" },
  { icon: FiTwitter, href: site.twitter, label: "Twitter" },
];

const stats = [
  { value: "1+", label: "Years Exp" },
  { value: "10+", label: "Projects" },
  { value: "60", label: "FPS Always" },
];

/* letter-by-letter floating entrance for the big name */
function FloatingLetters({ text, delay = 0.5 }: { text: string; delay?: number }) {
  return (
    <span aria-label={text} role="text" className="inline-block">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, y: 44, rotateX: 70, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: delay + i * 0.04, ease: EASE }}
          className="inline-block will-change-transform"
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* rotating role in a terminal-style frame */
function RotatingRole() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 3000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-baseline gap-3 font-mono text-[clamp(1rem,2.6vw,1.5rem)]">
      <span className="text-cyan-500/70">[</span>
      <span className="inline-grid text-gray-200">
        <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {longestRole}
        </span>
        <AnimatePresence mode="wait">
          <motion.span
            key={roles[index]}
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="col-start-1 row-start-1 whitespace-nowrap text-center"
          >
            {roles[index]}
            <motion.span
              aria-hidden
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
              className="ml-1.5 inline-block h-[0.85em] w-[0.5em] translate-y-[0.12em] bg-cyan-400/90"
            />
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="text-cyan-500/70">]</span>
    </span>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 600], [0, 130]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const orbScrollY = useTransform(scrollY, [0, 600], [0, 200]);

  // mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 55, damping: 18 });
  const smy = useSpring(my, { stiffness: 55, damping: 18 });
  const contentPX = useTransform(smx, [-1, 1], [8, -8]);
  const contentPY = useTransform(smy, [-1, 1], [6, -6]);
  const orbPX = useTransform(smx, [-1, 1], [-22, 22]);
  const orbPY = useTransform(smy, [-1, 1], [-14, 14]);

  const onMouseMove = (e: React.MouseEvent) => {
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  return (
    <section
      id="home"
      onMouseMove={onMouseMove}
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <Aurora />
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div className="light-beam" style={{ animationDelay: "-3s" }} />
      </div>

      {/* 3D orb — centered backdrop behind the name */}
      <motion.div
        style={{ y: orbScrollY }}
        aria-hidden
        className="absolute inset-0 opacity-45 md:opacity-60"
      >
        <motion.div style={{ x: orbPX, y: orbPY }} className="h-full w-full">
          <HeroOrb />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,transparent_30%,#050505_88%)]" />
      </motion.div>

      {/* vertical side labels */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        aria-hidden
        className="absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 font-mono text-[10px] tracking-[0.5em] text-gray-600 lg:block"
      >
        PORTFOLIO // {new Date().getFullYear()}
      </motion.span>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        aria-hidden
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[10px] tracking-[0.5em] text-gray-600 lg:block"
      >
        BUILT WITH FLUTTER + NEXT
      </motion.span>

      {/* centered content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex flex-1 items-center justify-center px-6 pt-24 pb-36"
      >
        <motion.div style={{ x: contentPX, y: contentPY }} className="w-full">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="mx-auto flex max-w-4xl flex-col items-center text-center"
          >
            <motion.div variants={item}>
              <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[11px] tracking-wide text-gray-300">
                <Terminal size={12} className="text-cyan-400" />
                <span className="text-gray-500">~/status:</span>
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                available — {site.company}
              </span>
            </motion.div>

            <h1
              className="font-display mt-9 text-[clamp(2.6rem,9vw,6.5rem)] font-bold leading-[1.02] tracking-tight"
              style={{ perspective: 800 }}
            >
              <span className="text-gradient block">
                <FloatingLetters text= "Mrityunjay Mishra" delay={0.45} />
              </span>
              <span className="block text-white/90">
                <FloatingLetters text="Mrityunjay Mishra" delay={0.9} />
              </span>
            </h1>

            <motion.div variants={item} className="mt-7">
              <RotatingRole />
            </motion.div>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 md:text-lg"
            >
              {site.tagline}
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.25}>
                <a
                  href="#projects"
                  className="btn-gradient group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm"
                >
                  View Projects
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href="#contact"
                  className="glass glow-border inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/5"
                >
                  <Mail size={16} className="text-cyan-400" />
                  Contact Me
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* bottom HUD strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.9, ease: EASE }}
        className="absolute inset-x-0 bottom-0 z-20"
      >
        <div className="mx-auto max-w-5xl px-6 pb-6">
          <div className="glass corners flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-2xl px-6 py-4">
            <div className="flex items-center gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <span className="font-display text-lg font-bold text-cyan-300 md:text-xl">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-5">
              <a
                href="#about"
                className="group hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-gray-500 transition-colors hover:text-cyan-300 sm:flex"
              >
                Scroll
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-block text-cyan-400"
                >
                  ↓
                </motion.span>
              </a>
              <span className="hidden h-4 w-px bg-white/10 sm:block" />
              <div className="flex items-center gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <Magnetic key={label} strength={0.45}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-all duration-300 hover:border-cyan-400/60 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                    >
                      <Icon size={14} />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
