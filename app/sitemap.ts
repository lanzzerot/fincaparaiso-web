import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

const ROUTES: [string, number, string[]][] = [
  ['', 1, ['finca-camping-presa', 'relax-presa', 'camping-orilla', 'camping-colores', 'cafe-fogata', 'presa-amanecer']],
  ['/reservar', 0.9, []],
  ['/camping', 0.9, ['camping-colores', 'camping-orilla', 'camping-sendero']],
  ['/glamping', 0.9, ['glamping-rancho', 'glamping-la-casita', 'glamping-la-mansion']],
  ['/pasadia', 0.9, ['relax-presa', 'presa-amanecer']],
  ['/comidas', 0.7, ['comida-almuerzo', 'comida-cena', 'comida-desayuno']],
  ['/actividades', 0.7, ['kayak-presa', 'act-fogata', 'pesca-presa', 'camping-sendero', 'act-caballo', 'act-paddle']],
  ['/galeria', 0.7, ['finca-camping-presa', 'carpa-orilla-nubes', 'relax-presa', 'kayak-presa', 'camping-orilla', 'glamping-la-mansion', 'pesca-presa', 'presa-amanecer', 'cafe-fogata', 'camping-colores', 'glamping-la-casita', 'camping-sendero', 'glamping-rancho']],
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
