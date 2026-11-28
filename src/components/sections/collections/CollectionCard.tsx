'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { TiltCard } from '@/components/motion';
import type { Collection } from '@/domain/types';
import { useContact } from '@/providers/ServicesProvider';

interface CollectionCardProps {
  readonly collection: Collection;
  readonly index: number;
}

/** Tilting product card (Motion). Opens WhatsApp with a message about that collection. */
export function CollectionCard({ collection, index }: CollectionCardProps) {
  const contact = useContact();

  return (
    <article className="collection-card w-[min(78vw,340px)] shrink-0 snap-center lg:w-[clamp(280px,24vw,360px)]">
      <TiltCard className="h-full">
        <a
          href={contact.message.build(collection.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Ver"
          className="group relative block aspect-[3/4] overflow-hidden rounded-t-[200px] rounded-b-sm border border-border [transform-style:preserve-3d]"
        >
          <div className="collection-img absolute inset-0">
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              sizes="(min-width: 1024px) 24vw, 78vw"
              className="scale-[1.06] object-cover brightness-[0.85] saturate-[0.85] transition-[scale,filter] duration-[1400ms] ease-luxe group-hover:scale-[1.16] group-hover:brightness-100 group-hover:saturate-105"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/15 to-transparent" />
          <span className="absolute top-10 left-1/2 -translate-x-1/2 font-display text-lg text-gold-light italic [transform:translateZ(30px)]">
            0{index + 1}
          </span>
          <div className="absolute inset-x-7 bottom-7 flex flex-col gap-1.5 [transform:translateZ(50px)]">
            <h3 className="text-4xl">{collection.title}</h3>
            <p className="text-sm text-muted-foreground">{collection.subtitle}</p>
            <span className="mt-3 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-gold-light transition-all duration-500 ease-luxe lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
              Consultar no WhatsApp <ArrowUpRight className="size-4" />
            </span>
          </div>
        </a>
      </TiltCard>
    </article>
  );
}
