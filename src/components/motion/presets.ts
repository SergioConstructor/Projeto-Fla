/**
 * Shared Motion presets. New effects are added here without touching
 * the components that consume them (Open/Closed Principle).
 */
export const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

export const revealVariants = {
  fadeUp: { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0 } },
  fadeIn: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  scaleIn: { hidden: { opacity: 0, scale: 0.86 }, visible: { opacity: 1, scale: 1 } },
  slideLeft: { hidden: { opacity: 0, x: 80 }, visible: { opacity: 1, x: 0 } },
  slideRight: { hidden: { opacity: 0, x: -80 }, visible: { opacity: 1, x: 0 } },
  blurIn: {
    hidden: { opacity: 0, filter: 'blur(14px)', y: 20 },
    visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
} as const;

export type RevealVariant = keyof typeof revealVariants;

export const staggerContainer = (stagger = 0.12, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});
