'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { GoldParticles, SplitReveal } from '@/components/motion';
import { CtaLink } from '@/components/shared/CtaLink';
import { StarRating } from '@/components/shared/StarRating';
import { WhatsAppIcon } from '@/components/shared/BrandIcons';
import { useIntro } from '@/providers/IntroProvider';
import { useBusiness, useContact } from '@/providers/ServicesProvider';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';
import { RotatingBadge } from './RotatingBadge';

/**
 * Hero.
 * - GSAP timeline plays when the preloader lifts (arch curtain, image, badge, copy).
 * - GSAP ScrollTrigger scrubs the scroll-out (copy drifts up/fades, image zooms).
 * - GSAP SplitText reveals the headline character by character.
 */
export function Hero() {
  const { done } = useIntro();
  const business = useBusiness();
  const contact = useContact();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!done) return;
      if (prefersReducedMotion()) {
        gsap.set(['.hero-fade', '.hero-badge', '.hero-line'], { opacity: 1 });
        gsap.set('.hero-arch', { clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }

      gsap
        .timeline()
        .fromTo('.hero-arch', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut' }, 0.2)
        .fromTo('.hero-img', { scale: 1.35, filter: 'brightness(0.35)' }, { scale: 1, filter: 'brightness(1)', duration: 2.4 }, 0.3)
        .fromTo('.hero-line', { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: 1.6 }, 0.9)
        .fromTo('.hero-fade', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.12 }, 1.1)
        .fromTo('.hero-badge', { scale: 0, rotate: -120, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.4, ease: 'back.out(1.6)' }, 1.3);

      const scrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-copy', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: scrub });
      gsap.to('.hero-parallax', { yPercent: 16, scale: 1.18, ease: 'none', scrollTrigger: scrub });
    },
    { scope: root, dependencies: [done] },
  );

  return (
    <section ref={root} id="inicio" className="relative flex min-h-svh items-center overflow-hidden pt-[calc(84px+2rem)] pb-20">
      <div aria-hidden className="absolute -top-[20vw] -right-[20vw] size-[70vw] animate-breathe rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.16),transparent_60%)] blur-[40px]" />
      <GoldParticles density={90} />

      <div className="container-luxe relative grid items-center gap-[clamp(2rem,5vw,5rem)] lg:grid-cols-[1.15fr_0.85fr]">
        <div className="hero-copy flex flex-col gap-8">
          <p className="hero-fade eyebrow inline-flex items-center gap-3 opacity-0">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-gold" />
            </span>
            Joalheria · Itabaiana - SE
          </p>

          <h1 className="flex flex-col text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.95]">
            <SplitReveal text="Feito com maestria." type="chars" delay={0.3} play={done} />
            <SplitReveal
              text="Eternamente seu."
              type="chars"
              delay={0.85}
              play={done}
              className="text-gold-gradient animate-gold-shine pl-[clamp(1rem,6vw,5rem)] italic"
            />
          </h1>

          <p className="hero-fade max-w-lg text-muted-foreground opacity-0">
            Transformamos suas ideias em joias únicas. Alianças, anéis e peças sob medida em ouro 18K,
            criadas com atenção a cada detalhe para eternizar a sua história.
          </p>

          <div className="hero-fade flex flex-wrap gap-4 opacity-0">
            <CtaLink href={contact.message.build()} external icon={<WhatsAppIcon className="size-[18px]" />}>
              Criar minha joia
            </CtaLink>
            <CtaLink href="#jornada" variant="outline-gold">
              Como funciona
            </CtaLink>
          </div>

          <a
            href={contact.location.directions()}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Google"
            className="hero-fade inline-flex w-fit items-center gap-4 rounded-full border border-border bg-white/[0.02] py-3 pr-5 pl-4 opacity-0 backdrop-blur-sm transition-colors hover:border-gold"
          >
            <strong className="font-display text-4xl leading-none font-medium text-gold-light">
              {business.rating.score.toLocaleString('pt-BR')}
            </strong>
            <span className="flex flex-col gap-0.5">
              <StarRating value={business.rating.score} size={14} />
              <small className="text-xs tracking-wide text-muted-foreground">
                {business.rating.total} avaliações no Google
              </small>
            </span>
          </a>
        </div>

        <div className="relative order-first mx-auto w-[min(82%,380px)] lg:order-none lg:mr-0 lg:w-[min(100%,460px)]">
          <div
            className="hero-arch arch relative aspect-[3/4] overflow-hidden bg-ink-3 shadow-[0_40px_120px_-40px_rgba(201,164,92,0.35)]"
            style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          >
            <div className="hero-parallax absolute inset-0 will-change-transform">
              <Image
                src="/images/hero-rings.jpg"
                alt="Par de alianças em ouro 18K, uma delas cravejada de diamantes, sobre veludo escuro"
                fill
                preload
                sizes="(min-width: 1024px) 460px, 80vw"
                className="hero-img object-cover"
              />
            </div>
          </div>
          <div className="hero-badge absolute bottom-[12%] -left-9 size-28 opacity-0 lg:-left-16 lg:size-36">
            <RotatingBadge text="Joias sob medida • Ouro 18K • Alemão Joias • " />
          </div>
          <span
            aria-hidden
            className="hero-line absolute top-[12%] -right-7 -bottom-7 w-px origin-top bg-gradient-to-b from-transparent via-gold to-transparent opacity-0"
          />
        </div>
      </div>

      <div aria-hidden className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.66rem] uppercase tracking-[0.4em] text-muted-foreground opacity-0 lg:flex">
        <span>Role</span>
        <span className="relative h-13 w-px overflow-hidden bg-border">
          <span className="absolute inset-0 animate-drip bg-gold" />
        </span>
      </div>
    </section>
  );
}
