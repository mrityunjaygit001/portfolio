"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { site } from "@/lib/data";
import Magnetic from "@/components/ui/Magnetic";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pb-10 pt-20">
      {/* animated divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-12 h-px w-full max-w-6xl origin-center bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-3">
          <span className="relative">
            <span className="absolute inset-0 rounded-lg bg-blue-500/30 blur-lg animate-pulse-glow" />
            <span className="glass-strong font-display relative flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-gradient">
              MM
            </span>
          </span>
          <div>
            <p className="text-sm font-semibold text-white">{site.name}</p>
            <p className="text-xs text-gray-500">Flutter Developer · UI/UX Designer</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: FiGithub, href: site.github, label: "GitHub" },
            { icon: FiLinkedin, href: site.linkedin, label: "LinkedIn" },
            { icon: FiTwitter, href: site.twitter, label: "Twitter" },
          ].map(({ icon: Icon, href, label }) => (
            <Magnetic key={label} strength={0.45}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-gray-400 transition-all duration-300 hover:text-white hover:shadow-[0_0_18px_rgba(59,130,246,0.4)]"
              >
                <Icon size={15} />
              </a>
            </Magnetic>
          ))}
          <Magnetic strength={0.45}>
            <a
              href="#home"
              aria-label="Back to top"
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-blue-300 transition-all duration-300 hover:text-white hover:shadow-[0_0_18px_rgba(34,211,238,0.5)]"
            >
              <ArrowUp size={15} />
            </a>
          </Magnetic>
        </div>
      </div>

      <p className="mt-10 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} {site.name}. Crafted with obsessive attention to detail.
      </p>
    </footer>
  );
}
