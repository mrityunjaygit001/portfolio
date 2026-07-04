"use client";

import { Smartphone, Palette, Layers, Gauge, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import AntigravityFloat from "@/components/ui/AntigravityFloat";

const icons = [Smartphone, Palette, Layers, Gauge];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[110px]"
      />
      <div
        aria-hidden
        className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-sky-600/[0.06] blur-[110px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="What I can do for you"
          subtitle="From first sketch to store release — a complete product partner."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={service.title} delay={0.07 * i}>
                <AntigravityFloat strength={i % 2 === 0 ? 20 : 38}>
                <TiltCard max={5}>
                  <div
                    style={{ "--accent": service.color } as React.CSSProperties}
                    className="glass group/card relative h-full overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:border-[var(--accent)]/50 hover:shadow-[0_0_60px_-12px_var(--accent)]"
                  >
                    {/* colorful corner bloom */}
                    <div
                      aria-hidden
                      className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${service.gradient} blur-2xl transition-all duration-700 group-hover/card:scale-150 group-hover/card:opacity-100 opacity-60`}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[2px]"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
                      }}
                    />
                    <div className="relative">
                      <div className="mb-6 flex items-start justify-between">
                        <div
                          className="inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover/card:scale-110 group-hover/card:-rotate-6"
                          style={{
                            color: service.color,
                            background: `${service.color}1c`,
                            border: `1px solid ${service.color}45`,
                            boxShadow: `0 0 28px ${service.color}30`,
                          }}
                        >
                          <Icon size={25} />
                        </div>
                        <ArrowUpRight
                          size={20}
                          className="translate-y-1 opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100"
                          style={{ color: service.color }}
                        />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white transition-colors duration-300 group-hover/card:text-[var(--accent)]">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-gray-400">
                        {service.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.points.map((p) => (
                          <span
                            key={p}
                            className="rounded-full px-3 py-1 text-[11px] font-medium transition-colors duration-300"
                            style={{
                              color: service.color,
                              background: `${service.color}14`,
                              border: `1px solid ${service.color}35`,
                            }}
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
                </AntigravityFloat>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
