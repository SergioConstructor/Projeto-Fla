'use client';

import { useRef } from 'react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { collections } from '@/config/content';
import { gsap, useGSAP } from '@/lib/gsap';
import { CollectionCard } from './CollectionCard';

/**
 * [GSAP ScrollTrigger + matchMedia]
 * Desktop: the section pins and vertical scroll drives the horizontal gallery;
 * each card's image counter-zooms via `containerAnimation`.
 * Mobile / reduced motion: the same markup is a native swipeable snap row.
 */
export function Collections() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current!.querySelector<HTMLElement>('.collections-track')!;
        const viewport = root.current!.querySelector<HTMLElement>('.collections-viewport')!;
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo('.collections-progress', { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: 1 },
        });

        gsap.utils.toArray<HTMLElement>('.collection-card').forEach((card) => {
          gsap.fromTo(
            card.querySelector('.collection-img'),
            { scale: 1.25, xPercent: 8 },
            {
              scale: 1,
              xPercent: 0,
              ease: 'none',
              scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'center center', scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="colecoes" className="section-pad relative overflow-hidden lg:flex lg:h-svh lg:items-center lg:py-0">
      <div className="container-luxe grid gap-12 lg:grid-cols-[minmax(0,400px)_1fr] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Coleções"
            title="Peças para"
            accent="cada momento."
            description="Alianças, solitários, brincos e correntes em ouro 18K. Todas podem ser personalizadas."
          />
          <span className="eyebrow hidden animate-nudge text-[0.72rem] lg:block">Role para explorar →</span>
        </div>

        <div className="collections-viewport -mx-5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:overflow-hidden lg:px-0 lg:py-6 lg:[mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] [&::-webkit-scrollbar]:hidden">
          <div className="collections-track flex w-max snap-x snap-mandatory gap-5 pb-2 lg:gap-8 lg:px-[4vw]">
            {collections.map((item, i) => (
              <CollectionCard key={item.id} collection={item} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden className="container-luxe absolute inset-x-0 bottom-[6vh] hidden h-px bg-border lg:block">
        <span className="collections-progress block h-full origin-left scale-x-0 bg-gold-gradient" />
      </div>
    </section>
  );
}
