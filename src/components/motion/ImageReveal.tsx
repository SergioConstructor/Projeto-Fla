'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';

interface ImageRevealProps {
  readonly src: string;
  readonly alt: string;
  readonly className?: string;
  readonly sizes?: string;
  readonly from?: 'bottom' | 'left' | 'right';
}

const clipFrom = {
  bottom: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
} as const;

/** [GSAP ScrollTrigger] Clip-path curtain + zoom-out on enter, then scrubbed inner parallax. */
export function ImageReveal({ src, alt, className, sizes = '50vw', from = 'bottom' }: ImageRevealProps) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline({ scrollTrigger: { trigger: frame.current, start: 'top 80%', once: true } })
        .fromTo(frame.current, { clipPath: clipFrom[from] }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' })
        .fromTo(inner.current, { scale: 1.4 }, { scale: 1.12, duration: 2.2 }, 0);

      gsap.fromTo(
        inner.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={cn('relative overflow-hidden bg-ink-3', className)}>
      <div ref={inner} className="absolute inset-0 will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}
