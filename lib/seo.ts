import type { Metadata } from 'next';
import { SITE, PRICES, MASSAGES, MASSAGE_PARTNER, money } from './site';

/** URL pública del sitio. En Vercel se toma del dominio de producción si no se define NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'http://localhost:3000'
).replace(/\/$/, '');

export const KEYWORDS = [
  'Finca Paraíso', 'Presa Rincón', 'Presa de Rincón Bonao', 'camping Presa Rincón', 'camping en Bonao', 'glamping República Dominicana', 'glamping en Bonao', 'pasadía Bonao',
  'camping República Dominicana', 'Jayaco Bonao', 'camping junto a la presa', 'kayak Bonao', 'ecoturismo Monseñor Nouel',
  'pasadía cerca de Santo Domingo', 'lugares para acampar en RD', 'proyecto ecológico',
];

/** Metadatos de una página: título, descripción, canonical y Open Graph con su URL. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · ${SITE.name}`, description, url: path, type: 'website', locale: 'es_DO', siteName: SITE.name },
    twitter: { card: 'summary_large_image', title: `${title} · ${SITE.name}`, description },
  };
}

const PHONE = '+1-' + SITE.whatsappDisplay;

/** Negocio para Google: Campground + LocalBusiness con ofertas, horario y servicios. */
export function businessJsonLd() {
  const offers = Object.values(PRICES).map((p) => {
    const price = p.kind === 'unit' ? p.unit[1] : p.kind === 'person' ? p.ad[1] : p.ad;
    const unit = p.kind === 'unit' ? 'por glamping, 1 noche' : p.kind === 'person' ? 'por adulto, 1 noche' : 'por adulto';
    return { '@type': 'Offer', name: p.name, description: `${p.name}: ${money(price)} ${unit}`, price, priceCurrency: 'DOP', availability: 'https://schema.org/InStock', url: `${SITE_URL}/reservar` };
  });
  offers.push(...MASSAGES.map((m) => ({ '@type': 'Offer', name: `${m.label} (${m.minutes} min)`, description: `Masaje con ${MASSAGE_PARTNER}, mínimo 5 personas: ${money(m.price)}`, price: m.price, priceCurrency: 'DOP', availability: 'https://schema.org/InStock', url: `${SITE_URL}/actividades#masajes` })));
  const amenities = ['Paseo en kayak', 'Baño en la presa', 'Derecho a pesca', 'Fogata', 'Hamacas y columpios', 'Cocina a leña', 'BBQ y horno de pizza', 'Baños y duchas', 'Parqueo privado', 'Dominó y juegos de mesa', 'Masajes'];
  return [
    {
      '@context': 'https://schema.org',
      '@type': ['Campground', 'LocalBusiness'],
      '@id': `${SITE_URL}/#negocio`,
      name: SITE.name,
      alternateName: 'Finca Paraíso Proyecto Ecológico',
      description: 'Proyecto ecológico de camping, glamping y pasadías a orillas de la Presa Rincón en Jayaco, Bonao. Kayak, pesca, fogata, hamacas y cocina a leña.',
      url: SITE_URL,
      logo: `${SITE_URL}/img/logo.svg`,
      image: [`${SITE_URL}/opengraph-image.jpg`, `${SITE_URL}/img/finca-camping-presa.jpg`, `${SITE_URL}/img/glamping-principal.jpg`, `${SITE_URL}/img/glamping-la-casita.jpg`, `${SITE_URL}/img/glamping-la-mansion.jpg`, `${SITE_URL}/img/relax-presa.jpg`, `${SITE_URL}/img/kayak-presa.jpg`],
      telephone: PHONE,
      priceRange: 'RD$400 – RD$17,000',
      currenciesAccepted: 'DOP',
      paymentAccepted: 'Transferencia bancaria',
      petsAllowed: true,
      smokingAllowed: false,
      address: { '@type': 'PostalAddress', addressLocality: 'Jayaco, Bonao', addressRegion: 'Monseñor Nouel', addressCountry: 'DO' },
      areaServed: 'República Dominicana',
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '23:59' }],
      checkinTime: '15:00',
      checkoutTime: '15:00',
      amenityFeature: amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      makesOffer: offers,
      contactPoint: { '@type': 'ContactPoint', telephone: PHONE, contactType: 'reservations', availableLanguage: ['es'] },
      ...(SITE.instagram ? { sameAs: [`https://instagram.com/${SITE.instagram}`] } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#web`,
      name: SITE.name,
      url: SITE_URL,
      inLanguage: 'es-DO',
      publisher: { '@id': `${SITE_URL}/#negocio` },
    },
  ];
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Inicio', path: '/' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE_URL + (it.path === '/' ? '' : it.path) })),
  };
}
