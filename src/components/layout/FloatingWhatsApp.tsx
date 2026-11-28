'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { WhatsAppIcon } from '@/components/shared/BrandIcons';
import { useContact } from '@/providers/ServicesProvider';

/** [Motion + shadcn Tooltip] Floating WhatsApp button that appears after the hero. */
export function FloatingWhatsApp() {
  const contact = useContact();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => setVisible(v > window.innerHeight * 0.7));

  return (
    <AnimatePresence>
      {visible && (
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.a
              href={contact.message.build()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar no WhatsApp"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="fixed right-[clamp(1rem,3vw,2rem)] bottom-[clamp(1rem,3vw,2rem)] z-[110] grid size-[62px] place-items-center rounded-full bg-gold-gradient text-ink shadow-[0_14px_40px_-10px_rgba(201,164,92,0.7)]"
            >
              <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border border-gold" />
              <WhatsAppIcon className="size-7" />
            </motion.a>
          </TooltipTrigger>
          <TooltipContent side="left" className="uppercase tracking-[0.14em]">
            Crie sua joia
          </TooltipContent>
        </Tooltip>
      )}
    </AnimatePresence>
  );
}

