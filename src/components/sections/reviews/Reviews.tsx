'use client';

import { Quote } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { CountUp, Marquee, Reveal } from '@/components/motion';
import { CtaLink } from '@/components/shared/CtaLink';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { StarRating } from '@/components/shared/StarRating';
import { reviews } from '@/config/content';
import type { Review } from '@/domain/types';
import { useBusiness, useContact } from '@/providers/ServicesProvider';

const initials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('');

/** shadcn Card + Avatar presenting a single Google review. */
function ReviewCard({ review }: { readonly review: Review }) {
  return (
    <Card className="relative mr-5 w-[clamp(300px,32vw,440px)] gap-5 rounded-none border-border bg-ink-2 py-8 transition-[border-color,translate] duration-500 ease-luxe hover:-translate-y-1.5 hover:border-gold">
      <Quote aria-hidden className="absolute top-6 right-7 size-12 text-gold/20" strokeWidth={1} />
      <CardContent className="flex flex-1 flex-col gap-5 px-8">
        <StarRating value={review.rating} size={14} animated={false} />
        <blockquote className="flex-1 font-display text-[1.3rem] leading-snug text-cream italic">
          {review.text}
        </blockquote>
      </CardContent>
      <CardFooter className="gap-3.5 px-8">
        <Avatar className="size-11">
          <AvatarFallback className="bg-gold-gradient text-xs font-semibold text-ink">
            {initials(review.author)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <strong className="text-sm font-medium">{review.author}</strong>
          <small className="text-xs text-muted-foreground">
            {review.meta} · {review.when}
          </small>
        </div>
      </CardFooter>
    </Card>
  );
}

export function Reviews() {
  const business = useBusiness();
  const contact = useContact();
  const half = Math.ceil(reviews.length / 2);

  return (
    <section id="avaliacoes" className="section-pad overflow-hidden">
      <div className="container-luxe flex flex-wrap items-end justify-between gap-12">
        <SectionHeading
          eyebrow="Avaliações"
          title="Quem viveu,"
          accent="recomenda."
          description="A confiança de quem eternizou momentos com a gente é o nosso maior brilho."
        />
        <Reveal
          variant="scaleIn"
          className="flex flex-col items-center gap-3 rounded-t-[200px] rounded-b-sm border border-border bg-[radial-gradient(120%_90%_at_50%_0%,rgba(201,164,92,0.12),transparent_70%)] px-12 py-10"
        >
          <CountUp
            to={business.rating.score}
            decimals={1}
            className="text-gold-gradient animate-gold-shine font-display text-[clamp(4.5rem,9vw,7rem)] leading-[0.9]"
          />
          <StarRating value={business.rating.score} size={22} />
          <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            <CountUp to={business.rating.total} /> avaliações no Google
          </span>
          <CtaLink href={contact.location.directions()} external variant="link-gold" size="sm" magnetic={false} className="h-auto py-1.5 text-[0.7rem]">
            Ver no Google Maps
          </CtaLink>
        </Reveal>
      </div>

      <div className="mt-[clamp(4rem,7vw,6rem)] flex flex-col gap-5">
        <Marquee duration={55}>
          {reviews.slice(0, half).map((r, i) => (
            <ReviewCard key={`a-${i}`} review={r} />
          ))}
        </Marquee>
        <Marquee duration={60} reverse>
          {reviews.slice(half).map((r, i) => (
            <ReviewCard key={`b-${i}`} review={r} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
