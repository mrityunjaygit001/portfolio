"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { timeline } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="timeline" className="relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Journey"
          title="The road so far"
          subtitle="Every milestone sharpened the craft."
        />

        <div ref={ref} className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-white/8 md:left-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan-400 via-sky-500 to-blue-500 shadow-[0_0_14px_rgba(99,102,241,0.7)] md:left-1/2"
          />

          <div className="space-y-14">
            {timeline.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={item.title}
                  className={`relative flex flex-col pl-12 md:w-1/2 md:pl-0 ${
                    left ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14"
                  }`}
                >
                  {/* node */}
                  <span
                    className={`absolute left-4 top-1.5 -translate-x-1/2 md:top-2 ${
                      left ? "md:left-full" : "md:left-0"
                    }`}
                  >
                    <span className="block h-3.5 w-3.5 rounded-full border-2 border-blue-400 bg-[#050505] shadow-[0_0_14px_rgba(59,130,246,0.9)]" />
                  </span>

                  <Reveal y={30} delay={0.05}>
                    <span className="font-mono text-xs tracking-[0.3em] text-cyan-400/80">
                      {item.year}
                    </span>
                    <h3 className="font-display mt-2 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">
                      {item.body}
                    </p>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
