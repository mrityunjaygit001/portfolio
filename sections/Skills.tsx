"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import AntigravityFloat from "@/components/ui/AntigravityFloat";

function ProgressRing({ level, color }: { level: number; color: string }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-16 w-16">
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
        <motion.circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - level / 100) }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{ filter: `drop-shadow(0 0 7px ${color})` }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
        {level}
      </span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-blue-600/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-cyan-600/[0.06] blur-[120px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I've mastered"
          subtitle="A focused toolkit, sharpened daily — depth over breadth."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={0.05 * (i % 5)} y={28}>
              <AntigravityFloat strength={16 + (i % 5) * 9}>
              <TiltCard max={10}>
                <div
                  style={
                    {
                      "--accent": skill.color,
                      "--accent-soft": `${skill.color}22`,
                    } as React.CSSProperties
                  }
                  className="glass corners group/skill relative flex h-full flex-col items-start overflow-hidden rounded-2xl p-5 transition-all duration-500 hover:border-[var(--accent)]/60 hover:shadow-[0_0_46px_-8px_var(--accent)]"
                >
                  {/* colored wash that blooms on hover */}
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-40 transition-opacity duration-500 group-hover/skill:opacity-100"
                    style={{
                      background: `radial-gradient(120% 90% at 15% 0%, var(--accent-soft), transparent 60%)`,
                    }}
                  />
                  {/* colored top edge */}
                  <div
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-[2px] opacity-70"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${skill.color}, transparent)`,
                    }}
                  />
                  <div className="relative mb-4 flex w-full items-start justify-between">
                    <ProgressRing level={skill.level} color={skill.color} />
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest"
                      style={{
                        color: skill.color,
                        background: `${skill.color}1a`,
                        border: `1px solid ${skill.color}40`,
                      }}
                    >
                      {skill.category}
                    </span>
                  </div>
                  <h3 className="font-display relative text-base font-semibold text-white transition-colors duration-300 group-hover/skill:text-[var(--accent)]">
                    {skill.name}
                  </h3>
                  <p className="relative mt-1.5 text-xs leading-relaxed text-gray-500 transition-colors duration-300 group-hover/skill:text-gray-400">
                    {skill.blurb}
                  </p>
                </div>
              </TiltCard>
              </AntigravityFloat>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
