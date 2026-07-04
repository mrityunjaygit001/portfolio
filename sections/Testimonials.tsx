"use client";

import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import AntigravityFloat from "@/components/ui/AntigravityFloat";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-600/[0.07] blur-[120px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Kind words"
          subtitle="What people say about working with me."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={0.08 * i}>
              <AntigravityFloat strength={18 + i * 14}>
              <TiltCard max={6}>
                <figure className="glass glow-border flex h-full flex-col rounded-3xl p-7">
                  <Quote size={22} className="mb-5 text-blue-400/60" />
                  <blockquote className="flex-1 text-sm leading-relaxed text-gray-300">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/30 text-xs font-bold text-white">
                      {t.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </TiltCard>
              </AntigravityFloat>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
