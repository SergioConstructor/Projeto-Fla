'use client';

import type { ComponentProps, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Magnetic } from '@/components/motion';
import { useAnchorNavigation } from '@/hooks/useAnchorNavigation';
import { cn } from '@/lib/utils';

type ButtonVariant = ComponentProps<typeof Button>['variant'];
type ButtonSize = ComponentProps<typeof Button>['size'];

interface CtaLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly icon?: ReactNode;
  readonly external?: boolean;
  readonly magnetic?: boolean;
  readonly cursorLabel?: string;
  readonly className?: string;
}

/**
 * Call-to-action link built on shadcn `Button` (asChild).
 * Composes behaviours (magnetic, smooth anchor, external) instead of re-implementing the button.
 */
export function CtaLink({
  href,
  children,
  variant = 'gold',
  size = 'pill',
  icon = <ArrowRight />,
  external = false,
  magnetic = true,
  cursorLabel,
  className,
}: CtaLinkProps) {
  const onAnchorClick = useAnchorNavigation();

  const button = (
    <Button asChild variant={variant} size={size} className={cn('group/cta', className)}>
      <a
        href={href}
        onClick={external ? undefined : onAnchorClick}
        data-cursor={cursorLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
        {icon && (
          <span className="inline-flex transition-transform duration-500 ease-luxe group-hover/cta:translate-x-1 group-hover/cta:-rotate-8">
            {icon}
          </span>
        )}
      </a>
    </Button>
  );

  return magnetic ? <Magnetic strength={0.25}>{button}</Magnetic> : button;
}
