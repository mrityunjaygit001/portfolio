"use client";

import { ReactNode } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Weightless "antigravity" wrapper: the element lags behind scroll velocity
 * and springs back into place, as if floating in zero gravity. Vary
 * `strength` across siblings to create depth.
 */
export default function AntigravityFloat({
  children,
  strength = 36,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 150, damping: 28, mass: 0.9 });
  const y = useTransform(smooth, [-2600, 0, 2600], [-strength, 0, strength]);

  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
