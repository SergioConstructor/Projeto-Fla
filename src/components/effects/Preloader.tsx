'use client';

import { useRef, useState } from 'react';
import { useIntro } from '@/providers/IntroProvider';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';

const PATHS = ['M32 6 L52 22 L32 58 L12 22 Z', 'M12 22 H52', 'M22 22 L32 6 L42 22 L32 58 L22 22'];

/**
 * [GSAP timeline] Intro: diamond outline is drawn, brand letters rise, counter hits 100,
 * then the curtain lifts. `finish()` fires as the curtain starts so the hero plays underneath.
 */
export function Preloader({ brand }: { readonly brand: string }) {
  const { finish } = useIntro();
  const [mounted, setMounted] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const count = { v: 0 };
      const tl = gsap.timeline();
      tl.fromTo(
        '.pl-path',
        { strokeDashoffset: 1, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 1.6, stagger: 0.25, ease: 'power2.inOut' },
        0,
      )
        .from('.pl-char', { yPercent: 110, duration: 1, stagger: 0.05 }, 0.4)
        .fromTo('.pl-sub', { opacity: 0, letterSpacing: '0.1em' }, { opacity: 1, letterSpacing: '0.45em', duration: 1.6 }, 0.9)
        .to(
          count,
          {
            v: 100,
            duration: 2.4,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, '0');
            },
          },
          0,
        )
        .fromTo('.pl-bar', { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, 0)
        .to('.pl-content', { opacity: 0, y: -30, duration: 0.6, ease: 'power2.in' }, '+=0.15')
        .to(root.current, { yPercent: -100, duration: 1.1, ease: 'power4.inOut', onStart: finish }, '-=0.15')
        .add(() => setMounted(false));

      if (prefersReducedMotion()) tl.timeScale(8);
    },
    { scope: root },
  );

  if (!mounted) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-label="Carregando"
      className="fixed inset-0 z-[300] grid place-items-center bg-ink"
    >
      <div className="pl-content flex flex-col items-center gap-6">
        <svg viewBox="0 0 64 64" aria-hidden className="size-[72px] drop-shadow-[0_0_18px_rgba(201,164,92,0.35)]">
          <defs>
            <linearGradient id="pl-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3dfa2" />
              <stop offset=".5" stopColor="#c9a45c" />
              <stop offset="1" stopColor="#8a6a2f" />
            </linearGradient>
          </defs>
          {PATHS.map((d) => (
            <path
              key={d}
              className="pl-path"
              d={d}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
              fill="none"
              stroke="url(#pl-gold)"
              strokeWidth={1.2}
              strokeLinejoin="round"
            />
          ))}
        </svg>
        <div className="flex font-display text-[clamp(2.4rem,6vw,4.2rem)] leading-none tracking-wide" aria-hidden>
          {Array.from(brand).map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.1em]">
              <span className="pl-char inline-block">{ch === ' ' ? '\u00A0' : ch}</span>
            </span>
          ))}
        </div>
        <p className="pl-sub text-xs uppercase text-gold opacity-0">Joias sob medida</p>
      </div>

      <div className="absolute inset-x-0 bottom-8 flex justify-between px-[clamp(1.25rem,4vw,3rem)] text-xs uppercase tracking-[0.3em] text-muted-foreground">
        <span>Itabaiana · SE</span>
        <span ref={counter} className="font-display text-2xl tracking-wide text-gold-light">
          000
        </span>
      </div>
      <div className="pl-bar absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold-gradient" />
    </div>
  );
}

