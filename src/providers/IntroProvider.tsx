'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useScroller } from './ScrollProvider';

/** Tracks whether the intro (preloader) finished, so hero animations can sync to it. */
interface IntroState {
  readonly done: boolean;
  readonly finish: () => void;
}

const IntroContext = createContext<IntroState>({ done: true, finish: () => {} });

export function IntroProvider({ children }: { readonly children: ReactNode }) {
  const scroller = useScroller();
  const [done, setDone] = useState(false);
  const finish = useCallback(() => setDone(true), []);

  useEffect(() => {
    document.body.classList.toggle('is-loading', !done);
    if (done) {
      scroller.unlock();
      return;
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    scroller.lock();
  }, [done, scroller]);

  return <IntroContext.Provider value={{ done, finish }}>{children}</IntroContext.Provider>;
}

export const useIntro = (): IntroState => useContext(IntroContext);
