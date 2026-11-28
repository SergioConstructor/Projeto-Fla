'use client';

import { useRef } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { navItems } from '@/config/content';
import { useAnchorNavigation } from '@/hooks/useAnchorNavigation';
import { useBusiness, useContact } from '@/providers/ServicesProvider';
import { InstagramIcon, WhatsAppIcon } from '@/components/shared/BrandIcons';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';

const linkClass =
  'inline-flex items-start gap-2.5 text-[0.92rem] text-muted-foreground transition-[color,translate] duration-300 hover:translate-x-1 hover:text-cream [&_svg]:mt-1 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-gold';

/** Footer with a giant outlined brand word scrubbed horizontally by GSAP. */
export function Footer() {
  const business = useBusiness();
  const contact = useContact();
  const onAnchorClick = useAnchorNavigation();
  const root = useRef<HTMLElement>(null);
  const { address } = business;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.footer-giant',
        { xPercent: -18 },
        { xPercent: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 1 } },
      );
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-border bg-ink-2 pt-24">
      <div className="container-luxe grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="flex flex-col gap-3">
          <h3 className="text-3xl">{business.name}</h3>
          <p className="font-display text-xl italic text-muted-foreground">{business.tagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="eyebrow mb-1 text-[0.7rem]">Navegue</h4>
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={onAnchorClick} className={linkClass}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="eyebrow mb-1 text-[0.7rem]">Contato</h4>
          <a href={contact.message.build()} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <WhatsAppIcon /> WhatsApp
          </a>
          <a href={contact.call.build()} className={linkClass}>
            <Phone /> {business.phoneDisplay}
          </a>
          <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <InstagramIcon /> {business.instagramHandle}
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="eyebrow mb-1 text-[0.7rem]">Endereço</h4>
          <a href={contact.location.directions()} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <MapPin />
            <span>
              {address.street} — {address.district}
              <br />
              {address.city} - {address.state}, {address.zip}
            </span>
          </a>
        </div>
      </div>

      <div className="mt-20 overflow-hidden" aria-hidden>
        <div className="footer-giant text-outline-gold whitespace-nowrap pb-[0.1em] font-display text-[clamp(5rem,19vw,18rem)] leading-[0.85] tracking-tight">
          Alemão <em className="text-gold-gradient animate-gold-shine [-webkit-text-stroke:0]">Joias</em>
        </div>
      </div>

      <Separator />
      <div className="container-luxe flex flex-wrap justify-between gap-4 py-6 text-xs tracking-wider text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {business.name}. Todos os direitos reservados.
        </span>
        <span>Feito com maestria · Itabaiana - SE</span>
      </div>
    </footer>
  );
}

