import type { BusinessInfo } from '@/domain/types';

/**
 * Single source of truth for the business data.
 * Changing phone, address or hours only requires editing this file.
 */
export const business: BusinessInfo = {
  name: 'Alemão Joias',
  tagline: 'Feito com maestria. Eternamente seu.',
  category: 'Joalheria',
  address: {
    street: 'R. Augusto Maynard, 152',
    district: 'Centro',
    city: 'Itabaiana',
    state: 'SE',
    zip: '49500-214',
    plusCode: '8H7C+FP Centro, Itabaiana - SE',
  },
  geo: { lat: -10.6863203, lng: -37.4281345 },
  phoneDisplay: '(79) 99957-9701',
  phoneE164: '+5579999579701',
  whatsappE164: '5579999579701',
  instagramHandle: '@alemaojoias',
  instagramUrl: 'https://www.instagram.com/alemaojoias/',
  mapsUrl:
    'https://www.google.com/maps/place/Alem%C3%A3o+Joias/@-10.6863203,-37.4384342,15z/data=!4m8!3m7!1s0x70ffa8882d2b5d7:0x748b13462c0dcacc!8m2!3d-10.6863203!4d-37.4281345!9m1!1b1!16s%2Fg%2F11f3cbqgq5',
  servicesUrl: 'https://alemaojoias.my.canva.site/',
  rating: { score: 4.7, total: 285 },
  // TODO(cliente): confirmar horários completos de funcionamento.
  hours: [
    { label: 'Segunda a Sexta', value: '08h às 18h' },
    { label: 'Sábado', value: '08h às 13h' },
    { label: 'Domingo', value: 'Fechado' },
  ],
};
