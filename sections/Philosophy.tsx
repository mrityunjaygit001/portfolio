"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { philosophy } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-20%", "30%"]);

  return (
    <section id="philosophy" ref={ref} className="relative overflow-hidden py-28 md:py-36">
      <motion.div
        aria-hidden
        style={{ y: glowY }}
        className="absolute left-1/2 top-0 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-sky-600/[0.06] blur-[120px]"
      />
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Philosophy"
          title="How I think about design"
          subtitle="Principles that guide every screen, component and commit."
        />

        <div className="space-y-px overflow-hidden rounded-3xl border border-white/8">
          {philosophy.map((p, i) => (
            <Reveal key={p.title} delay={0.06 * i} y={24}>
              <div className="group flex flex-col gap-3 bg-white/[0.02] p-8 transition-colors duration-500 hover:bg-white/[0.045] md:flex-row md:items-baseline md:gap-12 md:p-10">
                <span className="font-display shrink-0 text-sm font-bold text-blue-400/70 md:w-12">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-gradient md:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
                    {p.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
