"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, Send } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { site } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import Aurora from "@/components/backgrounds/Aurora";

function Field({
  label,
  name,
  type = "text",
  textarea = false,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const activeStyle = focused
    ? "border-blue-400/60 shadow-[0_0_24px_rgba(59,130,246,0.18)]"
    : "border-white/10";
  const shared = `w-full rounded-xl border bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 ${activeStyle}`;

  return (
    <div className="relative">
      <motion.label
        htmlFor={name}
        animate={{
          color: focused ? "#93c5fd" : "#6b7280",
          x: focused ? 2 : 0,
        }}
        className="mb-2 block text-xs font-medium uppercase tracking-[0.2em]"
      >
        {label}
      </motion.label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={`Your ${label.toLowerCase()}...`}
          className={`${shared} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={`Your ${label.toLowerCase()}...`}
          className={shared}
        />
      )}
    </div>
  );
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ""}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-36">
      <Aurora dim />
      <div className="relative mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something premium"
          subtitle="Have a project in mind? I'd love to hear about it."
        />

        <Reveal>
          <div className="glass glow-border grid overflow-hidden rounded-[2rem] lg:grid-cols-5">
            {/* info panel */}
            <div className="relative flex flex-col justify-between gap-10 border-b border-white/8 bg-gradient-to-br from-cyan-600/10 via-blue-600/5 to-transparent p-8 md:p-10 lg:col-span-2 lg:border-b-0 lg:border-r">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Get in touch
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  Open to freelance projects, collaborations and full-time
                  opportunities.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-8 flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <span className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-blue-400">
                    <Mail size={16} />
                  </span>
                  <span className="break-all">{site.email}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {[
                  { icon: FiGithub, href: site.github, label: "GitHub" },
                  { icon: FiLinkedin, href: site.linkedin, label: "LinkedIn" },
                ].map(({ icon: Icon, href, label }) => (
                  <Magnetic key={label} strength={0.4}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="glass flex h-11 w-11 items-center justify-center rounded-xl text-gray-300 transition-all duration-300 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                    >
                      <Icon size={17} />
                    </a>
                  </Magnetic>
                ))}
                <Magnetic strength={0.3}>
                  <a
                    href={site.resume}
                    download
                    className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-gray-200 transition-all duration-300 hover:text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                  >
                    <Download size={14} className="text-cyan-400" />
                    Resume
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* form */}
            <form onSubmit={submit} className="space-y-6 p-8 md:p-10 lg:col-span-3">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Name" name="name" value={name} onChange={setName} />
                <Field label="Email" name="email" type="email" value={email} onChange={setEmail} />
              </div>
              <Field label="Message" name="message" textarea value={message} onChange={setMessage} />
              <Magnetic strength={0.2}>
                <button
                  type="submit"
                  className="btn-gradient group inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold"
                >
                  Send Message
                  <Send size={15} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
