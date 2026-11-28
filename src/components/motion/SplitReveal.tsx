'use client';

import { useRef, type ElementType } from 'react';
import { cn } from '@/lib/utils';
import { gsap, prefersReducedMotion, SplitText, useGSAP } from '@/lib/gsap';

type SplitType = 'chars' | 'words' | 'lines';

interface SplitRevealProps {
  readonly text: string;
  readonly as?: ElementType;
  readonly className?: string;
  readonly type?: SplitType;
  readonly delay?: number;
  readonly stagger?: number;
  /**
   * Controlled mode: animation waits until `play` becomes true (e.g. after the preloader).
   * Uncontrolled (undefined): plays when the text scrolls into view.
   */
  readonly play?: boolean;
}

/**
 * [GSAP SplitText] Masked "rise from below" text reveal.
 * `autoSplit` re-splits on font load / resize so lines stay correct.
 */
export function SplitReveal({
  text,
  as: Tag = 'span',
  className,
  type = 'words',
  delay = 0,
  stagger,
  play,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || play === false) return;
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }

      SplitText.create(el, {
        type: type === 'chars' ? 'words,chars' : type,
        mask: type,
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 });
          return gsap.from(self[type], {
            yPercent: 115,
            rotate: type === 'lines' ? 0 : 6,
            duration: 1.2,
            delay,
            stagger: stagger ?? (type === 'chars' ? 0.028 : 0.07),
            ease: 'expo.out',
            scrollTrigger: play === undefined ? { trigger: el, start: 'top 88%', once: true } : undefined,
          });
        },
      });
    },
    { scope: ref, dependencies: [play] },
  );

  return (
    <Tag ref={ref} className={cn('invisible block', className)}>
      {text}
    </Tag>
  );
}
