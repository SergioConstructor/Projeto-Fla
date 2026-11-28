import type { ComponentType } from 'react';
import { Hero } from './hero/Hero';
import { MarqueeBand } from './marquee/MarqueeBand';
import { About } from './about/About';
import { Journey } from './journey/Journey';
import { Collections } from './collections/Collections';
import { Reviews } from './reviews/Reviews';
import { Faq } from './faq/Faq';
import { Visit } from './visit/Visit';
import { FinalCta } from './final-cta/FinalCta';

/**
 * Page composition as data (Open/Closed): to add, remove or reorder a section,
 * edit this list — the page component never changes.
 */
export interface SectionEntry {
  readonly key: string;
  readonly Component: ComponentType;
}

export const sections: readonly SectionEntry[] = [
  { key: 'hero', Component: Hero },
  { key: 'marquee', Component: MarqueeBand },
  { key: 'about', Component: About },
  { key: 'journey', Component: Journey },
  { key: 'collections', Component: Collections },
  { key: 'reviews', Component: Reviews },
  { key: 'faq', Component: Faq },
  { key: 'visit', Component: Visit },
  { key: 'final-cta', Component: FinalCta },
];
