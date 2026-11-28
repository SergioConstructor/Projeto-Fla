/**
 * Domain models — pure data contracts with no UI or framework dependency.
 * Every section consumes only the small interface it needs (ISP).
 */

export interface Address {
  readonly street: string;
  readonly district: string;
  readonly city: string;
  readonly state: string;
  readonly zip: string;
  readonly plusCode: string;
}

export interface GeoPoint {
  readonly lat: number;
  readonly lng: number;
}

export interface OpeningHours {
  readonly label: string;
  readonly value: string;
}

export interface Rating {
  readonly score: number;
  readonly total: number;
}

export interface BusinessInfo {
  readonly name: string;
  readonly tagline: string;
  readonly category: string;
  readonly address: Address;
  readonly geo: GeoPoint;
  readonly phoneDisplay: string;
  readonly phoneE164: string;
  readonly whatsappE164: string;
  readonly instagramHandle: string;
  readonly instagramUrl: string;
  readonly mapsUrl: string;
  readonly servicesUrl: string;
  readonly rating: Rating;
  readonly hours: readonly OpeningHours[];
}

export interface NavItem {
  readonly id: string;
  readonly label: string;
}

export interface JourneyStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
}

export interface Collection {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly image: string;
  readonly whatsappMessage: string;
}

export interface Review {
  readonly author: string;
  readonly meta: string;
  readonly when: string;
  readonly rating: number;
  readonly text: string;
}

export interface Highlight {
  readonly value: number;
  readonly decimals?: number;
  readonly suffix?: string;
  readonly label: string;
}

export interface Differential {
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}
