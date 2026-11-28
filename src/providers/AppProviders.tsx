'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import type { BusinessInfo } from '@/domain/types';
import { TooltipProvider } from '@/components/ui/tooltip';
import { IntroProvider } from './IntroProvider';
import { ScrollProvider } from './ScrollProvider';
import { ServicesProvider } from './ServicesProvider';

/** Composition root for all client-side providers. */
export function AppProviders({
  business,
  children,
}: {
  readonly business: BusinessInfo;
  readonly children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <ServicesProvider business={business}>
        <ScrollProvider>
          <IntroProvider>
            <TooltipProvider delayDuration={150}>{children}</TooltipProvider>
          </IntroProvider>
        </ScrollProvider>
      </ServicesProvider>
    </MotionConfig>
  );
}
