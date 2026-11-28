'use client';

import { motion } from 'motion/react';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { navItems } from '@/config/content';
import { useAnchorNavigation } from '@/hooks/useAnchorNavigation';
import { useBusiness, useContact } from '@/providers/ServicesProvider';
import { useScroller } from '@/providers/ScrollProvider';
import { EASE_LUXE } from '@/components/motion';

/** shadcn `Sheet` + Motion staggered links. Smooth scroll is paused while it's open. */
export function MobileMenu() {
  const business = useBusiness();
  const contact = useContact();
  const scroller = useScroller();
  const [open, setOpen] = useState(false);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) scroller.lock();
    else scroller.unlock();
  };
  const onAnchorClick = useAnchorNavigation(() => onOpenChange(false));

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="rounded-full xl:hidden" aria-label="Abrir menu">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full border-border bg-[radial-gradient(120%_80%_at_100%_0%,#241d14_0%,var(--ink)_60%)] px-8 pt-24 sm:max-w-md"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription>Navegue pelas seções do site</SheetDescription>
        </SheetHeader>
        <nav aria-label="Menu móvel" className="flex flex-col gap-1">
          {navItems.map((item, i) => (
            <div key={item.id} className="overflow-hidden">
              <motion.a
                href={`#${item.id}`}
                onClick={onAnchorClick}
                initial={{ y: '110%' }}
                animate={{ y: open ? '0%' : '110%' }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: EASE_LUXE }}
                className="flex items-baseline gap-4 font-display text-[clamp(2.2rem,9vw,3.4rem)] leading-tight"
              >
                <span className="font-sans text-xs tracking-[0.2em] text-gold">0{i + 1}</span>
                {item.label}
              </motion.a>
            </div>
          ))}
        </nav>
        <Separator className="my-8" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: open ? 1 : 0, y: open ? 0 : 20 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col gap-2 text-sm tracking-wider text-muted-foreground"
        >
          <a href={contact.message.build()} target="_blank" rel="noopener noreferrer">
            WhatsApp · {business.phoneDisplay}
          </a>
          <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram · {business.instagramHandle}
          </a>
        </motion.div>
      </SheetContent>
    </Sheet>
  );
}

