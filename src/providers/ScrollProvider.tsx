'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createScroller, NativeScroller, type Scroller } from '@/services/scroll/Scroller';

const fallback: Scroller = new NativeScroller();
const ScrollContext = createContext<Scroller>(fallback);

export function ScrollProvider({ children }: { readonly children: ReactNode }) {
  const [scroller, setScroller] = useState<Scroller>(fallback);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const instance = createScroller(reduce);
    setScroller(instance);
    return () => instance.destroy();
  }, []);

  return <ScrollContext.Provider value={scroller}>{children}</ScrollContext.Provider>;
}

export const useScroller = (): Scroller => useContext(ScrollContext);
