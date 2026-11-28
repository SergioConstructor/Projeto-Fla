'use client';

import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { navItems } from '@/config/content';
import { useAnchorNavigation } from '@/hooks/useAnchorNavigation';
import { useIntro } from '@/providers/IntroProvider';
import { useBusiness, useContact } from '@/providers/ServicesProvider';
import { CtaLink } from '@/components/shared/CtaLink';
import { WhatsAppIcon } from '@/components/shared/BrandIcons';
import { EASE_LUXE } from '@/components/motion';
import { cn } from '@/lib/utils';
import { MobileMenu } from './MobileMenu';

/** [Motion] Fixed header: hides on scroll down, reappears on scroll up, glassy after the hero. */
export function Header() {
  const business = useBusiness();
  const contact = useContact();
  const { done } = useIntro();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const onAnchorClick = useAnchorNavigation();

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(current > previous && current > 240);
    setSolid(current > 60);
  });

  return (
    <motion.header
      initial={{ y: '-100%' }}
      animate={{ y: done && !hidden ? '0%' : '-100%' }}
      transition={{ duration: 0.9, ease: EASE_LUXE, delay: done && !solid ? 0.6 : 0 }}
      className={cn(
        'fixed inset-x-0 top-0 z-[100] flex h-[84px] items-center border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-700',
        solid && 'border-border bg-ink/70 backdrop-blur-xl backdrop-saturate-150',
      )}
    >
      <div className="container-luxe flex items-center justify-between gap-8">
        <a href="#" onClick={onAnchorClick} aria-label={`${business.name} — início`} className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full border border-gold font-display text-xl text-gold-light transition-transform duration-700 ease-luxe group-hover:rotate-[360deg]">
            A
          </span>
          <span className="font-display text-[1.45rem] tracking-wide">
            Alemão <em className="text-gold">Joias</em>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden gap-9 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={onAnchorClick}
              className="group relative h-[1.4em] overflow-hidden text-[0.72rem] uppercase leading-[1.4em] tracking-[0.22em] text-muted-foreground"
            >
              <span className="block transition-transform duration-500 ease-luxe group-hover:-translate-y-full">
                {item.label}
              </span>
              <span className="absolute inset-x-0 top-full block text-gold-light transition-transform duration-500 ease-luxe group-hover:-translate-y-full">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CtaLink
            href={contact.message.build()}
            external
            size="sm"
            icon={<WhatsAppIcon className="size-4" />}
            className="hidden h-10 px-5 text-[0.7rem] sm:inline-flex"
          >
            Fale conosco
          </CtaLink>
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  );
}

