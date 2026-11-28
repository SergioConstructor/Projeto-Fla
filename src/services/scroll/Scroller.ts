import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Scroll abstraction. Components depend on `Scroller`, so the smooth (Lenis)
 * and native implementations are fully interchangeable (LSP + DIP).
 */
export interface Scroller {
  scrollTo(target: string | number): void;
  lock(): void;
  unlock(): void;
  destroy(): void;
}

const HEADER_OFFSET = -70;

/** Lenis driven by the GSAP ticker so ScrollTrigger and smooth scroll stay in perfect sync. */
export class LenisScroller implements Scroller {
  private readonly lenis: Lenis;
  private readonly tick = (time: number) => this.lenis.raf(time * 1000);

  constructor() {
    gsap.registerPlugin(ScrollTrigger);
    this.lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: false,
    });
    this.lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(this.tick);
    gsap.ticker.lagSmoothing(0);
  }

  scrollTo(target: string | number): void {
    this.lenis.scrollTo(target, { offset: typeof target === 'string' ? HEADER_OFFSET : 0 });
  }

  lock(): void {
    this.lenis.stop();
  }

  unlock(): void {
    this.lenis.start();
  }

  destroy(): void {
    gsap.ticker.remove(this.tick);
    this.lenis.destroy();
  }
}

export class NativeScroller implements Scroller {
  scrollTo(target: string | number): void {
    if (typeof target === 'number') {
      window.scrollTo({ top: target });
      return;
    }
    const el = document.querySelector<HTMLElement>(target);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET });
  }

  lock(): void {
    document.body.style.overflow = 'hidden';
  }

  unlock(): void {
    document.body.style.overflow = '';
  }

  destroy(): void {
    this.unlock();
  }
}

export function createScroller(prefersReducedMotion: boolean): Scroller {
  return prefersReducedMotion ? new NativeScroller() : new LenisScroller();
}
