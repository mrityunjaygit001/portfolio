"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const groups = ["Core", "Backend", "State", "Design", "Tools"];

const groupColors: Record<string, string> = {
  Core: "#22d3ee",
  Backend: "#38bdf8",
  State: "#818cf8",
  Design: "#7dd3fc",
  Tools: "#94a3b8",
};

export default function TechStack() {
  return (
    <section id="stack" className="relative overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.06] blur-[130px]"
      />
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Tech Stack"
          title="My daily arsenal"
          subtitle="The technologies behind everything I ship."
        />

        <div className="space-y-8">
          {groups.map((group, gi) => (
            <Reveal key={group} delay={0.06 * gi}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <span
                  className="w-24 shrink-0 text-xs font-semibold uppercase tracking-[0.25em]"
                  style={{ color: groupColors[group] }}
                >
                  {group}
                </span>
                <div className="flex flex-wrap gap-3">
                  {techStack
                    .filter((t) => t.group === group)
                    .map((t) => (
                      <motion.span
                        key={t.name}
                        whileHover={{ y: -4, scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 320, damping: 18 }}
                        style={
                          {
                            "--chip": groupColors[group],
                            border: `1px solid ${groupColors[group]}35`,
                            background: `${groupColors[group]}0d`,
                          } as React.CSSProperties
                        }
                        className="cursor-default rounded-full px-5 py-2.5 text-sm text-gray-200 backdrop-blur-md transition-all duration-300 hover:text-[var(--chip)] hover:shadow-[0_0_24px_-6px_var(--chip)]"
                        data-cursor="hover"
                      >
                        {t.name}
                      </motion.span>
                    ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
