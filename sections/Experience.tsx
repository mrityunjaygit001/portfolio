"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, MapPin, CalendarDays } from "lucide-react";
import { site } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

const points = [
  "Building and shipping production Flutter applications end-to-end",
  "Translating Figma designs into pixel-perfect, animated UI",
  "Integrating REST APIs, Firebase services and push notifications",
  "Profiling and optimizing apps to a consistent 60 FPS",
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" ref={ref} className="relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I work"
          subtitle="Professional experience shipping real products to real users."
        />

        <div className="relative pl-8 md:pl-12">
          {/* glowing vertical line */}
          <div className="absolute left-2 top-0 h-full w-px bg-white/8 md:left-3" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-2 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan-400 via-sky-500 to-blue-500 shadow-[0_0_12px_rgba(99,102,241,0.8)] md:left-3"
          />
          <div className="absolute left-2 top-10 -translate-x-1/2 md:left-3">
            <span className="relative flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-40" />
              <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-blue-400 bg-[#050505] shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
            </span>
          </div>

          <Reveal>
            <TiltCard max={5}>
              <div className="glass glow-border rounded-3xl p-8 md:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                      Flutter Developer
                    </h3>
                    <p className="mt-2 flex items-center gap-2 text-blue-300">
                      <Briefcase size={15} />
                      {site.company}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 text-sm text-gray-500">
                    <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-gray-300">
                      <CalendarDays size={13} className="text-cyan-400" />
                      2025 — Present · {site.experience}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <MapPin size={12} /> {site.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-8 space-y-3.5">
                  {points.map((p, i) => (
                    <Reveal key={p} delay={0.1 + i * 0.08} y={16}>
                      <li className="flex items-start gap-3 text-sm leading-relaxed text-gray-400 md:text-base">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.8)]" />
                        {p}
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
