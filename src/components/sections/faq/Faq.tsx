'use client';

import { motion } from 'motion/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { EASE_LUXE, revealVariants, staggerContainer } from '@/components/motion';
import { CtaLink } from '@/components/shared/CtaLink';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { WhatsAppIcon } from '@/components/shared/BrandIcons';
import { faqs } from '@/config/content';
import { useContact } from '@/providers/ServicesProvider';

/** shadcn Accordion with Motion-staggered entrance. */
export function Faq() {
  const contact = useContact();

  return (
    <section id="duvidas" className="section-pad relative">
      <div className="container-luxe grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-10 lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="Tudo o que você"
            accent="precisa saber."
            description="Não encontrou sua pergunta? Nossa equipe responde rapidinho pelo WhatsApp."
          />
          <div>
            <CtaLink
              href={contact.message.build('Olá! Tenho uma dúvida sobre joias sob medida.')}
              external
              variant="outline-gold"
              icon={<WhatsAppIcon className="size-4" />}
            >
              Tirar uma dúvida
            </CtaLink>
          </div>
        </div>

        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {faqs.map((faq, i) => (
              <motion.div key={faq.question} variants={revealVariants.fadeUp} transition={{ duration: 0.9, ease: EASE_LUXE }}>
                <AccordionItem value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="group gap-6 py-7 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-normal hover:no-underline [&>svg]:size-5 [&>svg]:text-gold">
                    <span className="flex items-baseline gap-5">
                      <span className="font-sans text-xs tracking-[0.2em] text-gold">0{i + 1}</span>
                      <span className="transition-colors group-hover:text-gold-light">{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-7 pl-10 text-[0.98rem] leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
