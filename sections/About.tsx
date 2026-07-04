"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Smartphone, Zap } from "lucide-react";
import { site } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import AntigravityFloat from "@/components/ui/AntigravityFloat";

const highlights = [
  { icon: Smartphone, title: "Mobile First", body: "Native-feeling Flutter apps for iOS & Android", color: "#38bdf8" },
  { icon: Palette, title: "Design Driven", body: "Interfaces designed in Figma, obsessed over in code", color: "#818cf8" },
  { icon: Code2, title: "Full Stack", body: "From pixel to API — I own the whole surface", color: "#34d399" },
  { icon: Zap, title: "Performance", body: "60fps or it doesn't ship", color: "#7dd3fc" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-sky-600/[0.07] blur-[110px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About"
          title="Craft, curiosity, and code"
          subtitle="A developer who believes premium products are built one obsessive detail at a time."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed text-gray-400 md:text-lg">
              <p>
                Hi, I&apos;m{" "}
                <span className="font-semibold text-white">{site.name}</span> — a
                Flutter developer, full-stack engineer and UI/UX designer at{" "}
                <span className="text-blue-300">{site.company}</span>.
              </p>
              <p>
                I live at the intersection of engineering and design. My work
                starts in Figma, gets architected in Dart, and doesn&apos;t ship
                until every transition, easing curve and empty state feels
                intentional.
              </p>
              <p>
                In {site.experience.toLowerCase()} of professional experience
                I&apos;ve shipped production apps end-to-end — from design systems
                and state management to REST integrations, Firebase backends and
                store releases.
              </p>
            </div>
          </Reveal>

          <motion.div style={{ y: parallax }} className="grid grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={0.08 * i}>
                <AntigravityFloat strength={i % 2 === 0 ? 16 : 30}>
                <TiltCard>
                  <div
                    style={{ "--accent": h.color } as React.CSSProperties}
                    className="glass group/hl h-full rounded-2xl p-6 transition-all duration-500 hover:border-[var(--accent)]/50 hover:shadow-[0_0_40px_-10px_var(--accent)]"
                  >
                    <div
                      className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-500 group-hover/hl:scale-110 group-hover/hl:-rotate-6"
                      style={{
                        color: h.color,
                        background: `${h.color}1c`,
                        border: `1px solid ${h.color}40`,
                        boxShadow: `0 0 22px ${h.color}30`,
                      }}
                    >
                      <h.icon size={20} />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white transition-colors duration-300 group-hover/hl:text-[var(--accent)]">
                      {h.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">{h.body}</p>
                  </div>
                </TiltCard>
                </AntigravityFloat>
              </Reveal>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
