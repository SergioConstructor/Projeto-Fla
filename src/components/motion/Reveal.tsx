'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE_LUXE, revealVariants, type RevealVariant } from './presets';

interface RevealProps {
  readonly children: ReactNode;
  readonly variant?: RevealVariant;
  readonly delay?: number;
  readonly duration?: number;
  readonly amount?: number;
  readonly className?: string;
}

/** [Motion] Generic viewport reveal. Behaviour is chosen by `variant`, not by branching code. */
export function Reveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 1.1,
  amount = 0.3,
  className,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={revealVariants[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE_LUXE }}
    >
      {children}
    </motion.div>
  );
}
