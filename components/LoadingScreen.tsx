"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onDone }: { onDone?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let value = 0;
    const interval = setInterval(() => {
      value += Math.random() * 22 + 8;
      if (value >= 100) {
        value = 100;
        clearInterval(interval);
        setTimeout(() => setVisible(false), 350);
      }
      setProgress(Math.floor(value));
    }, 160);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#050505]"
          exit={{ opacity: 0, filter: "blur(12px)", scale: 1.04 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-10"
          >
            <div className="absolute inset-0 rounded-2xl bg-blue-500/30 blur-2xl animate-pulse-glow" />
            <div className="glass-strong relative flex h-20 w-20 items-center justify-center rounded-2xl">
              <span className="font-display text-3xl font-bold text-gradient">
                MM
              </span>
            </div>
          </motion.div>

          <div className="h-px w-56 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <p className="mt-4 font-mono text-xs tracking-[0.3em] text-gray-500">
            {progress}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
