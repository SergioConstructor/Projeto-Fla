import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { business } from '@/config/business';
import { AppProviders } from '@/providers/AppProviders';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  // TODO: definir NEXT_PUBLIC_SITE_URL com o domínio final (ex.: https://alemaojoias.com.br).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Alemão Joias · Joias Sob Medida em Itabaiana - SE',
  description:
    'Alemão Joias: alianças, anéis, brincos e correntes em ouro 18K. Joias sob medida criadas com maestria em Itabaiana - SE. Nota 4,7 com 285 avaliações no Google.',
  openGraph: {
    title: 'Alemão Joias · Joias Sob Medida',
    description: business.tagline,
    type: 'website',
    locale: 'pt_BR',
    images: ['/images/hero-rings.jpg'],
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#0d0b09',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'JewelryStore',
  name: business.name,
  image: '/images/hero-rings.jpg',
  telephone: business.phoneE164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${business.address.street} - ${business.address.district}`,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.zip,
    addressCountry: 'BR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: business.rating.score,
    reviewCount: business.rating.total,
  },
  sameAs: [business.instagramUrl],
};

export default function RootLayout({ children }: { readonly children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`dark ${cormorant.variable} ${manrope.variable}`}>
      <body className="is-loading">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <AppProviders business={business}>{children}</AppProviders>
      </body>
    </html>
  );
}
