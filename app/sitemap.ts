import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { GALLERY, WEDDINGS } from '@/lib/gallery';

const ROUTES: [string, number, string[]][] = [
  ['', 1, ['finca-camping-presa', 'relax-presa', 'camping-orilla', 'camping-colores', 'cafe-fogata', 'presa-amanecer']],
  ['/reservar', 0.9, []],
  ['/camping', 0.9, ['camping-colores', 'camping-orilla', 'camping-sendero']],
  ['/glamping', 0.9, ['glamping-principal', 'glamping-rancho', 'glamping-la-casita', 'glamping-la-mansion']],
  ['/pasadia', 0.9, ['relax-presa', 'presa-amanecer']],
  ['/comidas', 0.7, ['comida-almuerzo', 'cena-viveres', 'desayuno-sandwich']],
  ['/actividades', 0.7, ['kayak-presa', 'fogata-amigas', 'pesca-montanas', 'domino-mesa', 'camping-sendero', 'paseo-caballo', 'paddle-presa']],
  ['/masajes', 0.8, ['masaje-presa', 'masaje-toldo', 'masaje-espalda', 'masaje-carpa']],
  ['/bodas', 0.8, WEDDINGS.map((g) => g.src.replace('/img/', '').replace('.jpg', ''))],
  ['/galeria', 0.7, GALLERY.map((g) => g.src.replace('/img/', '').replace('.jpg', ''))],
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
