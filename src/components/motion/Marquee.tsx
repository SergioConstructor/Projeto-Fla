import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  readonly children: ReactNode;
  /** Seconds for one full loop. */
  readonly duration?: number;
  readonly reverse?: boolean;
  readonly className?: string;
}

/** [CSS] Infinite, GPU-friendly horizontal loop. Content is duplicated for a seamless seam. */
export function Marquee({ children, duration = 30, reverse = false, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        'group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]',
        className,
      )}
      style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
    >
      <div
        className={cn(
          'flex w-max animate-marquee group-hover:[animation-play-state:paused]',
          reverse && '[animation-direction:reverse]',
        )}
      >
        <div className="flex shrink-0 items-stretch">{children}</div>
        <div className="flex shrink-0 items-stretch" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
