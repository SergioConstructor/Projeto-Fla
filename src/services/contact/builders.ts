import type { GeoPoint } from '@/domain/types';
import type { CallLinkBuilder, LocationLinkBuilder, MessageLinkBuilder } from './contracts';

/** Each class has a single reason to change: the URL format of one channel (SRP). */

export class WhatsAppLinkBuilder implements MessageLinkBuilder {
  constructor(
    private readonly phoneE164: string,
    private readonly defaultMessage: string,
  ) {}

  build(message: string = this.defaultMessage): string {
    const text = encodeURIComponent(message);
    return `https://wa.me/${this.phoneE164}?text=${text}`;
  }
}

export class TelLinkBuilder implements CallLinkBuilder {
  constructor(private readonly phoneE164: string) {}

  build(): string {
    return `tel:${this.phoneE164}`;
  }
}

export class GoogleMapsLocationBuilder implements LocationLinkBuilder {
  constructor(
    private readonly placeUrl: string,
    private readonly geo: GeoPoint,
    private readonly zoom = 17,
  ) {}

  directions(): string {
    return this.placeUrl;
  }

  embed(): string {
    const { lat, lng } = this.geo;
    return `https://www.google.com/maps?q=${lat},${lng}&z=${this.zoom}&output=embed`;
  }
}
