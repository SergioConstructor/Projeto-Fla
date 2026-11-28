'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { EASE_LUXE } from '@/components/motion';
import { CtaLink } from '@/components/shared/CtaLink';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { WhatsAppIcon } from '@/components/shared/BrandIcons';
import { journeySteps } from '@/config/content';
import { useContact } from '@/providers/ServicesProvider';
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/utils';

/**
 * "A jornada de uma joia".
 * - GSAP ScrollTrigger: progress line scrubbed by scroll + active step detection.
 * - Motion AnimatePresence: sticky image stage cross-fades with a clip-path wipe.
 */
export function Journey() {
  const contact = useContact();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const current = journeySteps[active];

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.journey-step').forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 60%',
          end: 'bottom 40%',
          onToggle: (self) => self.isActive && setActive(i),
        });
      });

      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.journey-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.journey-list', start: 'top 65%', end: 'bottom 65%', scrub: true } },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="jornada"
      className="section-pad relative bg-[linear-gradient(to_bottom,var(--ink),var(--ink-2)_30%,var(--ink-2)_70%,var(--ink))]"
    >
      <div className="container-luxe">
        <SectionHeading
          align="center"
          eyebrow="Joias sob medida"
          title="A jornada de"
          accent="uma joia."
          description="Do primeiro esboço à entrega: um processo colaborativo, transparente e feito para que cada detalhe seja exatamente como você sonhou."
        />

        <div className="mt-[clamp(4rem,8vw,7rem)] grid gap-[clamp(3rem,7vw,7rem)] lg:grid-cols-2">
          <div aria-hidden className="relative hidden lg:block">
            <div className="arch sticky top-[calc(84px+3vh)] aspect-[3/4] max-h-[78vh] overflow-hidden bg-ink-3">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.image}
                  className="absolute inset-0"
                  initial={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 1.2 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.5 } }}
                  transition={{ duration: 1.1, ease: EASE_LUXE }}
                >
                  <Image src={current.image} alt="" fill sizes="50vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-6 left-7 z-10 flex items-baseline gap-2 overflow-hidden font-display text-cream [text-shadow:0_4px_30px_rgba(0,0,0,0.6)]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={current.number}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.6, ease: EASE_LUXE }}
                    className="inline-block text-7xl leading-none"
                  >
                    {current.number}
                  </motion.span>
                </AnimatePresence>
                <small className="text-xl text-gold-light">/ 0{journeySteps.length}</small>
              </div>
            </div>
          </div>

          <ol className="journey-list relative flex flex-col gap-16 pl-13 lg:gap-[clamp(5rem,22vh,14rem)] lg:py-[10vh]">
            <span aria-hidden className="absolute top-0 bottom-0 left-[7px] w-px bg-border">
              <span className="journey-fill absolute inset-0 origin-top bg-gradient-to-b from-gold-light to-gold shadow-[0_0_12px_rgba(201,164,92,0.6)]" />
            </span>

            {journeySteps.map((step, i) => {
              const isActive = active === i;
              return (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1, ease: EASE_LUXE }}
                  className="journey-step relative"
                >
                  <div className={cn('flex flex-col gap-4 transition-opacity duration-700 lg:opacity-35', isActive && 'lg:opacity-100')}>
                    <span
                      aria-hidden
                      className={cn(
                        'absolute top-1.5 -left-13 size-[15px] rounded-full border border-gold bg-ink-2 transition-all duration-500',
                        isActive && 'scale-125 bg-gold shadow-[0_0_0_6px_rgba(201,164,92,0.15),0_0_24px_rgba(201,164,92,0.7)]',
                      )}
                    />
                    <span className="eyebrow text-[0.72rem]">Passo {step.number}</span>
                    <h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)]">{step.title}</h3>
                    <p className="max-w-md text-muted-foreground">{step.description}</p>
                    <div className="arch relative mt-2 aspect-[4/3] overflow-hidden lg:hidden">
                      <Image src={step.image} alt={step.title} fill sizes="100vw" className="object-cover" />
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] flex justify-center">
          <CtaLink href={contact.message.build()} external icon={<WhatsAppIcon className="size-[18px]" />}>
            Começar minha joia
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
