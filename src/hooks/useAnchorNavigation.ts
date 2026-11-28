'use client';

import type { MouseEvent } from 'react';
import { useScroller } from '@/providers/ScrollProvider';

/** Returns a click handler that smooth-scrolls to in-page anchors (`#id`). */
export function useAnchorNavigation(after?: () => void) {
  const scroller = useScroller();

  return (event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    event.preventDefault();
    scroller.scrollTo(href === '#' ? 0 : href);
    after?.();
  };
}
