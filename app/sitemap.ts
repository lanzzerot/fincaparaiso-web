import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

const ROUTES: [string, number, string[]][] = [
  ['', 1, ['hero-carpa', 'glamping-casita', 'lago-presa']],
  ['/reservar', 0.9, []],
  ['/camping', 0.9, ['hero-carpa']],
  ['/glamping', 0.9, ['glamping-casita', 'glamping-mansion']],
  ['/pasadia', 0.9, ['lago-presa']],
  ['/comidas', 0.7, ['comida-almuerzo', 'comida-cena', 'comida-desayuno']],
  ['/actividades', 0.7, ['act-kayak', 'act-fogata', 'act-pesca', 'act-hamacas', 'act-caballo', 'act-paddle']],
  ['/estadia', 0.6, []],
  ['/preguntas', 0.6, []],
  ['/contacto', 0.6, []],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(([r, priority, imgs]) => ({
    url: SITE_URL + r,
    lastModified,
    changeFrequency: 'monthly',
    priority,
    images: imgs.map((i) => `${SITE_URL}/img/${i}.jpg`),
  }));
}
