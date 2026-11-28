import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Reveal, SplitReveal } from '@/components/motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly accent?: string;
  readonly description?: ReactNode;
  readonly align?: 'left' | 'center';
  readonly className?: string;
}

/** Eyebrow badge + GSAP split title (with gold italic accent) + Motion description. */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        'flex max-w-3xl flex-col gap-6',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <Reveal variant="fadeIn">
        <Badge
          variant="outline"
          className="eyebrow gap-3 rounded-full border-border px-4 py-1.5 text-[0.7rem] font-normal"
        >
          <span className="h-px w-6 bg-gold" aria-hidden />
          {eyebrow}
        </Badge>
      </Reveal>
      <h2 className="text-[clamp(2.4rem,5.4vw,4.6rem)]">
        <SplitReveal text={title} />
        {accent && (
          <SplitReveal text={accent} delay={0.15} className="text-gold-gradient animate-gold-shine italic" />
        )}
      </h2>
      {description && (
        <Reveal variant="blurIn" delay={0.3} className="max-w-xl text-muted-foreground">
          {description}
        </Reveal>
      )}
    </header>
  );
}
