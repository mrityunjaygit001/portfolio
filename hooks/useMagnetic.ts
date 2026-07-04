"use client";

import { useRef, useCallback } from "react";
import { useMotionValue, useSpring } from "framer-motion";

/**
 * Magnetic attraction: element eases toward the cursor while hovered
 * and springs back on leave. Spread returned handlers on the element,
 * pass x/y to a motion component's style.
 */
export function useMagnetic(strength = 0.35) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 15, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 180, damping: 15, mass: 0.6 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      rawX.set((e.clientX - rect.left - rect.width / 2) * strength);
      rawY.set((e.clientY - rect.top - rect.height / 2) * strength);
    },
    [rawX, rawY, strength]
  );

  const onMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { ref, x, y, onMouseMove, onMouseLeave };
}
