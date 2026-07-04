"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Smartphone } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { projects, type Project } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import Reveal from "@/components/ui/Reveal";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <TiltCard max={6} className="h-full w-[85vw] max-w-md shrink-0 md:w-[30rem]">
      <article
        style={{ "--accent": project.accent } as React.CSSProperties}
        className="glass flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:border-[var(--accent)]/50 hover:shadow-[0_0_60px_-12px_var(--accent)]"
      >
        {/* visual */}
        <div
          className={`relative h-56 overflow-hidden bg-gradient-to-br ${project.gradient} md:h-64`}
        >
          <div className="bg-grid absolute inset-0 opacity-60" />
          <div
            aria-hidden
            className="absolute -bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full blur-[70px]"
            style={{ background: project.accent, opacity: 0.5 }}
          />
          {/* stylized phone mock */}
          <div className="absolute inset-x-0 bottom-0 flex justify-center">
            <div className="glass-strong h-36 w-44 translate-y-8 rounded-t-[1.6rem] border-b-0 p-3 transition-transform duration-500 group-hover:translate-y-4">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
              <div className="space-y-2">
                <div className="h-2.5 w-3/4 rounded-full bg-white/25" />
                <div className="h-2.5 w-1/2 rounded-full bg-white/15" />
                <div className="mt-3 flex gap-2">
                  <div className="h-10 w-1/2 rounded-lg bg-white/10" />
                  <div className="h-10 w-1/2 rounded-lg bg-white/10" />
                </div>
              </div>
            </div>
          </div>
          <span className="glass absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide text-white">
            <Smartphone size={11} style={{ color: project.accent }} />
            {project.tag}
          </span>
          <span className="font-display absolute right-4 top-3 text-4xl font-bold text-white/10">
            0{index + 1}
          </span>
        </div>

        {/* body */}
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <h3 className="font-display text-xl font-bold text-white md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full px-3 py-1 text-[11px] font-medium"
                style={{
                  color: project.accent,
                  background: `${project.accent}14`,
                  border: `1px solid ${project.accent}38`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={project.live}
              className="group/btn inline-flex items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold text-white transition-all duration-300 hover:brightness-110"
              style={{
                background: `linear-gradient(120deg, ${project.accent}, #3b82f6)`,
                boxShadow: `0 8px 26px -10px ${project.accent}`,
              }}
            >
              Live Demo
              <ArrowUpRight size={13} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
            <a
              href={project.github}
              className="glass inline-flex items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold text-gray-200 transition-all duration-300 hover:bg-white/10 hover:border-[var(--accent)]/60 hover:text-white"
            >
              <FiGithub size={13} />
              GitHub
            </a>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-62%"]);

  return (
    <section id="projects" className="relative">
      {/* pinned horizontal showcase on desktop */}
      <div ref={trackRef} className="relative hidden lg:block" style={{ height: `${projects.length * 90}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div
            aria-hidden
            className="absolute left-1/4 top-0 h-80 w-80 rounded-full bg-cyan-600/[0.07] blur-[110px]"
          />
          <div className="mx-auto w-full max-w-6xl px-6">
            <SectionHeading
              eyebrow="Projects"
              title="Selected work"
              subtitle="Scroll to explore — each project engineered with obsessive detail."
            />
          </div>
          <motion.div style={{ x }} className="flex items-stretch gap-8 pl-[8vw]">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* stacked layout on mobile / tablet */}
      <div className="py-28 lg:hidden">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            subtitle="Each project engineered with obsessive detail."
          />
          <div className="grid gap-8 sm:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={0.06 * i}>
                <div className="[&>div]:w-full [&>div]:max-w-none">
                  <ProjectCard project={p} index={i} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
