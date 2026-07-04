"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2, Play, RotateCcw, Trophy, Timer, Crosshair } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const OrbGame = dynamic(() => import("@/components/three/OrbGame"), { ssr: false });

const GAME_SECONDS = 30;
const BEST_KEY = "orb-hunter-best";

export default function Game() {
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [best, setBest] = useState(0);
  const playingRef = useRef(false);
  const scoreRef = useRef(0);

  // load persisted best after hydration (async callback keeps the effect pure)
  useEffect(() => {
    const raf = requestAnimationFrame(() =>
      setBest(Number(localStorage.getItem(BEST_KEY) ?? 0))
    );
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    playingRef.current = phase === "playing";
    if (phase !== "playing") return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          setPhase("done");
          const final = scoreRef.current;
          const prevBest = Number(localStorage.getItem(BEST_KEY) ?? 0);
          if (final > prevBest) localStorage.setItem(BEST_KEY, String(final));
          setBest(Math.max(prevBest, final));
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  const start = () => {
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(GAME_SECONDS);
    setPhase("playing");
  };

  const handlePop = () => {
    scoreRef.current += 1;
    setScore((s) => s + 1);
  };

  return (
    <section id="game" className="relative overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[30rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-600/[0.06] blur-[130px]"
      />
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Mini Game"
          title="Orb Hunter"
          subtitle="Because a portfolio should be fun too — pop as many orbs as you can in 30 seconds."
        />

        <Reveal>
          <div className="glass glow-border corners relative overflow-hidden rounded-[2rem]">
            {/* HUD */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-6 py-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Gamepad2 size={16} className="text-cyan-400" />
                Orb Hunter
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-cyan-300">
                  <Crosshair size={12} /> Score: {score}
                </span>
                <span
                  className={`glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${
                    phase === "playing" && timeLeft <= 5 ? "text-rose-400" : "text-blue-300"
                  }`}
                >
                  <Timer size={12} /> {timeLeft}s
                </span>
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sky-300">
                  <Trophy size={12} /> Best: {best}
                </span>
              </div>
            </div>

            {/* arena */}
            <div className="relative h-[26rem] md:h-[30rem]">
              <OrbGame playingRef={playingRef} onPop={handlePop} />

              <AnimatePresence>
                {phase !== "playing" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 bg-[#050505]/55 backdrop-blur-[3px]"
                  >
                    {phase === "done" ? (
                      <>
                        <motion.p
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 260, damping: 16 }}
                          className="font-display text-4xl font-bold text-gradient-vivid md:text-5xl"
                        >
                          {score} orbs!
                        </motion.p>
                        <p className="text-sm text-gray-400">
                          {score >= best && score > 0
                            ? "New personal best — certified orb hunter 🏆"
                            : "Nice reflexes. One more round?"}
                        </p>
                        <button
                          onClick={start}
                          className="btn-gradient inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold"
                        >
                          <RotateCcw size={15} /> Play Again
                        </button>
                      </>
                    ) : (
                      <>
                        <p className="max-w-sm px-6 text-center text-sm text-gray-300">
                          Click the glowing orbs as fast as you can. They teleport and
                          speed up with every hit.
                        </p>
                        <button
                          onClick={start}
                          className="btn-gradient inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold"
                        >
                          <Play size={15} /> Start Game
                        </button>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
