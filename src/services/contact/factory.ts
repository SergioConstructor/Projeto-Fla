import type { BusinessInfo } from '@/domain/types';
import type { ContactServices } from './contracts';
import { GoogleMapsLocationBuilder, TelLinkBuilder, WhatsAppLinkBuilder } from './builders';

/** Composition root: the only place that knows which concrete builders are used. */
export function createContactServices(info: BusinessInfo): ContactServices {
  return {
    message: new WhatsAppLinkBuilder(
      info.whatsappE164,
      `Olá, ${info.name}! Vim pelo site e gostaria de criar uma joia sob medida.`,
    ),
    call: new TelLinkBuilder(info.phoneE164),
    location: new GoogleMapsLocationBuilder(info.mapsUrl, info.geo),
  };
}
