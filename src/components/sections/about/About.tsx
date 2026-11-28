'use client';

import { motion } from 'motion/react';
import { useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CountUp, EASE_LUXE, ImageReveal, Reveal, revealVariants, staggerContainer } from '@/components/motion';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { differentials, highlights } from '@/config/content';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';

export function About() {
  const root = useRef<HTMLElement>(null);

  // [GSAP] floating card drifts against the image while scrolling.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.about-float',
        { yPercent: 40 },
        { yPercent: -40, ease: 'none', scrollTrigger: { trigger: '.about-media', start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="sobre" className="section-pad relative overflow-hidden">
      <div className="container-luxe grid items-center gap-[clamp(3rem,7vw,7rem)] lg:grid-cols-2">
        <div className="about-media relative">
          <ImageReveal
            src="/images/atelier.jpg"
            alt="Mãos de ourives moldando um anel de ouro na bancada"
            from="left"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/5] rounded-tr-[180px]"
          />
          <div className="about-float absolute -right-2 -bottom-10 lg:-right-8">
            <Reveal variant="scaleIn" delay={0.5}>
              <Card className="max-w-[230px] gap-2 rounded-none border-border bg-ink-2/90 py-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-md">
                <CardContent className="flex flex-col gap-1 px-7">
                  <CountUp to={285} suffix="+" className="font-display text-5xl leading-none text-gold-light" />
                  <span className="text-xs text-muted-foreground">clientes encantados que avaliaram no Google</span>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>

        <div className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="A Joalheria"
            title="Joias que contam"
            accent="a sua história."
            description="Na Alemão Joias, cada peça nasce de uma conversa. Unimos o olhar atento da nossa designer ao trabalho minucioso dos ourives para criar joias que refletem quem você é — da escolha do metal ao último polimento."
          />

          <motion.ul
            variants={staggerContainer(0.15, 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col"
          >
            {differentials.map((item, i) => (
              <motion.li
                key={item.title}
                variants={revealVariants.fadeUp}
                transition={{ duration: 1, ease: EASE_LUXE }}
                className="flex gap-6 border-t border-border py-6 transition-[padding] duration-500 ease-luxe hover:pl-3"
              >
                <span className="font-display text-xl text-gold italic">0{i + 1}</span>
                <div>
                  <h3 className="mb-1 text-2xl">{item.title}</h3>
                  <p className="text-[0.95rem] text-muted-foreground">{item.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      <div className="container-luxe mt-[clamp(5rem,9vw,8rem)] grid grid-cols-2 border-y border-border lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal
            key={h.label}
            delay={i * 0.12}
            className="flex flex-col items-center gap-1.5 border-border px-4 py-10 text-center [&:nth-child(n+2)]:border-l max-lg:[&:nth-child(3)]:border-l-0 max-lg:[&:nth-child(n+3)]:border-t"
          >
            <CountUp
              to={h.value}
              decimals={h.decimals}
              suffix={h.suffix}
              className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-none text-gold-light"
            />
            <span className="eyebrow text-[0.7rem] tracking-[0.2em] text-muted-foreground">{h.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
