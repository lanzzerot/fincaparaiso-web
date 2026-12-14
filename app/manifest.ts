import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Finca Paraíso · Proyecto ecológico',
    short_name: 'Finca Paraíso',
    description: 'Camping, glamping y pasadías a orillas de la Presa Rincón en Jayaco, Bonao.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F2E6',
    theme_color: '#1E3D23',
    lang: 'es-DO',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
