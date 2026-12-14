/** Fotos reales de la finca para la galería (inicio y /galeria). */
export type Photo = { src: string; alt: string; w: number; h: number };

export const GALLERY: Photo[] = [
  { src: '/img/finca-camping-presa.jpg', alt: 'Casas de campaña, hamacas y ranchos frente a la presa', w: 1280, h: 960 },
  { src: '/img/carpa-orilla-nubes.jpg', alt: 'Casa de campaña a la orilla de la presa', w: 960, h: 1280 },
  { src: '/img/relax-presa.jpg', alt: 'Descansando frente a la presa y las montañas', w: 960, h: 1280 },
  { src: '/img/kayak-presa.jpg', alt: 'Paseo en kayak por la presa', w: 960, h: 1280 },
  { src: '/img/camping-orilla.jpg', alt: 'Camping a la orilla al atardecer', w: 960, h: 1280 },
  { src: '/img/glamping-la-mansion.jpg', alt: 'Glamping La Mansión: dos camas dentro de la casa de campaña', w: 896, h: 1195 },
  { src: '/img/pesca-presa.jpg', alt: 'Pesca desde la orilla', w: 828, h: 1464 },
  { src: '/img/presa-amanecer.jpg', alt: 'Amanecer en la presa con los botes en la orilla', w: 960, h: 1280 },
  { src: '/img/cafe-fogata.jpg', alt: 'Café de la mañana en el área de fogata', w: 960, h: 1280 },
  { src: '/img/camping-colores.jpg', alt: 'Casas de campaña de colores frente al agua', w: 960, h: 1280 },
  { src: '/img/glamping-la-casita.jpg', alt: 'Glamping La Casita', w: 720, h: 1280 },
  { src: '/img/camping-sendero.jpg', alt: 'Sendero entre las casas de campaña y las hamacas', w: 960, h: 1280 },
  { src: '/img/glamping-rancho.jpg', alt: 'Glamping con techo de cana y sillas rojas', w: 1290, h: 1526 },
];
