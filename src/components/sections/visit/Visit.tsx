'use client';

import { motion } from 'motion/react';
import { Clock, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { EASE_LUXE, Reveal, revealVariants, staggerContainer } from '@/components/motion';
import { CtaLink } from '@/components/shared/CtaLink';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { InstagramIcon } from '@/components/shared/BrandIcons';
import { useBusiness, useContact } from '@/providers/ServicesProvider';

interface InfoBlock {
  readonly icon: ReactNode;
  readonly title: string;
  readonly body: ReactNode;
}

export function Visit() {
  const business = useBusiness();
  const contact = useContact();
  const { address } = business;

  const blocks: readonly InfoBlock[] = [
    {
      icon: <MapPin />,
      title: 'Endereço',
      body: (
        <>
          {address.street} — {address.district}
          <br />
          {address.city} - {address.state}, {address.zip}
        </>
      ),
    },
    {
      icon: <Clock />,
      title: 'Horários',
      body: (
        <dl className="flex flex-col">
          {business.hours.map((h) => (
            <div key={h.label} className="flex justify-between gap-4">
              <dt>{h.label}</dt>
              <dd className="text-cream">{h.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      icon: <Phone />,
      title: 'Telefone & WhatsApp',
      body: (
        <a href={contact.call.build()} className="transition-colors hover:text-gold-light">
          {business.phoneDisplay}
        </a>
      ),
    },
    {
      icon: <InstagramIcon />,
      title: 'Instagram',
      body: (
        <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold-light">
          {business.instagramHandle}
        </a>
      ),
    },
  ];

  return (
    <section id="visite" className="section-pad">
      <div className="container-luxe grid items-stretch gap-[clamp(3rem,6vw,6rem)] lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Visite a loja"
            title="Venha nos"
            accent="conhecer."
            description="No coração de Itabaiana, um espaço pensado para você escolher com calma, experimentar e criar a sua joia."
          />

          <motion.ul
            variants={staggerContainer(0.12, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {blocks.map((b) => (
              <motion.li key={b.title} variants={revealVariants.fadeUp} transition={{ duration: 0.9, ease: EASE_LUXE }}>
                <Card className="group h-full gap-0 rounded-none border-border bg-ink-2/60 py-5 transition-colors duration-500 hover:border-gold/60">
                  <CardContent className="flex gap-4 px-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink [&_svg]:size-5">
                      {b.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="eyebrow mb-1.5 font-sans text-[0.7rem] font-medium tracking-[0.22em]">{b.title}</h3>
                      <div className="text-[0.92rem] text-muted-foreground">{b.body}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.li>
            ))}
          </motion.ul>

          <div className="flex flex-wrap gap-4">
            <CtaLink href={contact.location.directions()} external>
              Como chegar
            </CtaLink>
            <CtaLink href={contact.message.build('Olá! Gostaria de agendar uma visita à loja.')} external variant="outline-gold">
              Agendar visita
            </CtaLink>
          </div>
        </div>

        <Reveal variant="scaleIn" className="group arch relative min-h-[420px] overflow-hidden rounded-b-sm border border-border">
          <iframe
            title={`Mapa — ${business.name}`}
            src={contact.location.embed()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 [filter:grayscale(1)_invert(0.92)_sepia(0.35)_contrast(0.9)] transition-[filter] duration-1000 ease-luxe group-hover:[filter:none]"
          />
          <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-[18px] -translate-1/2 transition-opacity duration-500 group-hover:opacity-0">
            <span className="absolute inset-0 animate-radar rounded-full border border-gold" />
            <span className="absolute inset-0 animate-radar rounded-full border border-gold [animation-delay:1.4s]" />
            <span className="absolute inset-0 rounded-full bg-gold shadow-[0_0_20px_var(--gold)]" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
