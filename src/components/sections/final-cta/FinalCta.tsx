'use client';

import { useRef } from 'react';
import { GoldParticles, Reveal, SplitReveal } from '@/components/motion';
import { CtaLink } from '@/components/shared/CtaLink';
import { WhatsAppIcon } from '@/components/shared/BrandIcons';
import { useContact } from '@/providers/ServicesProvider';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';

/** Closing CTA: concentric rings of light scrubbed open by GSAP as the section arrives. */
export function FinalCta() {
  const contact = useContact();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.cta-ring',
        { scale: 0.35, opacity: 0, rotate: -30 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: 1 },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden py-[clamp(8rem,16vw,14rem)] text-center">
      <GoldParticles density={60} />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          aria-hidden
          className="cta-ring absolute top-1/2 left-1/2 aspect-square -translate-1/2 rounded-full border border-gold/20"
          style={{
            width: `min(${110 - i * 25}vw, ${1100 - i * 260}px)`,
            background: i === 0 ? 'radial-gradient(circle, rgba(201,164,92,0.14) 0%, transparent 60%)' : undefined,
          }}
        />
      ))}

      <div className="container-luxe relative flex flex-col items-center gap-8">
        <Reveal variant="fadeIn" className="eyebrow">
          Atendimento personalizado
        </Reveal>
        <h2 className="text-[clamp(2.8rem,7vw,6.4rem)]">
          <SplitReveal text="Sua história merece" />
          <SplitReveal text="uma joia única." delay={0.2} className="text-gold-gradient animate-gold-shine italic" />
        </h2>
        <Reveal variant="blurIn" delay={0.4}>
          <p className="max-w-lg text-muted-foreground">
            Fale agora com nossa equipe e dê o primeiro passo para criar a peça que vai marcar o seu momento.
          </p>
        </Reveal>
        <Reveal variant="scaleIn" delay={0.6}>
          <CtaLink
            href={contact.message.build()}
            external
            size="pill-lg"
            cursorLabel="Vamos?"
            icon={<WhatsAppIcon className="size-5" />}
          >
            Conversar no WhatsApp
          </CtaLink>
        </Reveal>
      </div>
    </section>
  );
}
