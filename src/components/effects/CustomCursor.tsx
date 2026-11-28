'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';

const INTERACTIVE = 'a, button, [data-cursor]';

/** [Motion] Gold dot + trailing ring. Grows over interactive elements and shows optional labels. */
export function CustomCursor() {
  const enabled = useMediaQuery('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 24, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 220, damping: 24, mass: 0.5 });
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('has-custom-cursor');
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(INTERACTIVE);
      setHovering(Boolean(el));
      setLabel(el?.dataset.cursor ?? null);
    };
    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = label ? 96 : hovering ? 64 : 36;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[400] size-1.5 -translate-1/2 rounded-full bg-gold-light"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden
        className={cn(
          'pointer-events-none fixed top-0 left-0 z-[400] grid -translate-1/2 place-items-center rounded-full border border-gold/60 transition-colors duration-300',
          hovering && 'border-gold-light bg-gold/10 backdrop-blur-[2px]',
        )}
        style={{ x: ringX, y: ringY }}
        animate={{ width: size, height: size }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        {label && <span className="text-[0.6rem] uppercase tracking-[0.2em] text-gold-light">{label}</span>}
      </motion.div>
    </>
  );
}

