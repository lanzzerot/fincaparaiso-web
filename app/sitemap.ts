import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

const ROUTES = ['', '/camping', '/glamping', '/pasadia', '/comidas', '/actividades', '/estadia', '/reservar', '/preguntas', '/contacto'];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({ url: SITE.url + r, changeFrequency: 'monthly', priority: r === '' ? 1 : r === '/reservar' ? 0.9 : 0.7 }));
}
