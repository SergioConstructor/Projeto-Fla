'use client';

import { motion, useScroll, useSpring } from 'motion/react';

/** [Motion] Thin gold bar at the top showing reading progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[120] h-0.5 origin-left bg-gold-gradient"
      style={{ scaleX }}
    />
  );
}

