'use client';

import { Gem } from 'lucide-react';
import { useRef } from 'react';
import { Marquee } from '@/components/motion';
import { marqueeWords } from '@/config/content';
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Two counter-scrolling ribbons (CSS marquee) whose tilt is scrubbed by GSAP,
 * plus a skew that reacts to scroll velocity.
 */
export function MarqueeBand() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const scrub = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 };
      gsap.fromTo('.ribbon-gold', { rotate: -4 }, { rotate: 2, ease: 'none', scrollTrigger: scrub });
      gsap.fromTo('.ribbon-dark', { rotate: 3 }, { rotate: -2, ease: 'none', scrollTrigger: scrub });

      const skewTo = gsap.quickTo('.ribbon-skew', 'skewX', { duration: 0.6, ease: 'power3' });
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => skewTo(gsap.utils.clamp(-12, 12, self.getVelocity() / -250)),
      });
    },
    { scope: root },
  );

  const items = marqueeWords.map((word) => (
    <span key={word} className="inline-flex items-center gap-10 pr-10 font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-tight whitespace-nowrap italic">
      {word}
      <Gem className="size-5 shrink-0 not-italic" strokeWidth={1.4} />
    </span>
  ));

  return (
    <div ref={root} aria-label="Nossas especialidades" className="relative overflow-hidden py-20">
      <div className="ribbon-gold relative z-10 -ml-[5%] w-[110%] bg-gold-gradient animate-gold-shine py-4 text-ink">
        <div className="ribbon-skew">
          <Marquee duration={36}>{items}</Marquee>
        </div>
      </div>
      <div className="ribbon-dark -mt-14 -ml-[5%] w-[110%] border-y border-border bg-ink-3 py-4 text-transparent [-webkit-text-stroke:1px_var(--gold)] [&_svg]:text-gold">
        <div className="ribbon-skew">
          <Marquee duration={44} reverse>
            {items}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
