/** Fotos reales de la finca para la galería (inicio y /galeria). */
export type Cat = 'camping' | 'glamping' | 'presa' | 'noche' | 'incluido' | 'extras';
export type Photo = { src: string; alt: string; w: number; h: number; cat?: Cat[]; extra?: string; href?: string };

export const CATS: { id: Cat | 'todo'; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'extras', label: 'Extras y masajes' },
  { id: 'incluido', label: 'Incluido' },
  { id: 'camping', label: 'Camping' },
  { id: 'glamping', label: 'Glamping' },
  { id: 'presa', label: 'La presa' },
  { id: 'noche', label: 'De noche' },
];

export const GALLERY: Photo[] = [
  { src: '/img/finca-camping-presa.jpg', alt: 'Casas de campaña, hamacas y ranchos frente a la presa', w: 1280, h: 960, cat: ['camping'] },
  { src: '/img/masaje-presa.jpg', alt: 'Masaje descontracturante con vista a la presa', w: 960, h: 1280, cat: ['extras'], extra: 'Masaje · desde RD$400', href: '/masajes' },
  { src: '/img/camping-noche.jpg', alt: 'El camping de noche con luces junto a la presa', w: 828, h: 640, cat: ['camping', 'noche'] },
  { src: '/img/paddle-presa.jpg', alt: 'Paddle board en la presa', w: 1290, h: 1298, cat: ['extras'], extra: 'Paddle · costo extra', href: '/reservar' },
  { src: '/img/glamping-principal.jpg', alt: 'Glamping bajo techo de cana con dos camas, sillas rojas y hamaca entre los árboles', w: 896, h: 1195, cat: ['glamping'], extra: 'Glamping · desde RD$5,500', href: '/glamping' },
  { src: '/img/glamping-interior.jpg', alt: 'Interior del glamping con dos camas', w: 960, h: 1280, cat: ['glamping'] },
  { src: '/img/paseo-caballo.jpg', alt: 'Paseo a caballo por la finca', w: 960, h: 1280, cat: ['extras'], extra: 'Paseo a caballo · costo extra', href: '/reservar' },
  { src: '/img/kayak-presa.jpg', alt: 'Paseo en kayak por la presa', w: 960, h: 1280, cat: ['incluido'] },
  { src: '/img/amanecer-bote.jpg', alt: 'Amanecer en la presa desde el bote', w: 960, h: 1280, cat: ['presa'] },
  { src: '/img/horno-pizza.jpg', alt: 'Pizza en el horno de leña', w: 960, h: 1280, cat: ['incluido'] },
  { src: '/img/bote-remo-presa.jpg', alt: 'Paseo en bote de remo por la presa', w: 1290, h: 1287, cat: ['extras'], extra: 'Bote de remo · costo extra', href: '/reservar' },
  { src: '/img/relax-presa.jpg', alt: 'Descansando frente a la presa y las montañas', w: 960, h: 1280, cat: ['presa'] },
  { src: '/img/masaje-toldo.jpg', alt: 'Masaje al aire libre bajo el toldo', w: 960, h: 1280, cat: ['extras'], extra: 'Masaje · desde RD$400', href: '/masajes' },
  { src: '/img/enramada-noche.jpg', alt: 'La enramada iluminada al anochecer', w: 828, h: 622, cat: ['noche'] },
  { src: '/img/glamping-la-mansion.jpg', alt: 'Glamping La Mansión: dos camas dentro de la casa de campaña', w: 896, h: 1195, cat: ['glamping'], extra: 'La Mansión · RD$10,000 la noche', href: '/glamping' },
  { src: '/img/presa-contemplando.jpg', alt: 'Contemplando la presa bajo un cielo de nubes', w: 1280, h: 960, cat: ['presa'] },
  { src: '/img/masaje-espalda.jpg', alt: 'Masaje relajante en la grama', w: 960, h: 1280, cat: ['extras'], extra: 'Masaje · desde RD$400', href: '/masajes' },
  { src: '/img/camping-orilla.jpg', alt: 'Camping a la orilla al atardecer', w: 960, h: 1280, cat: ['camping'] },
  { src: '/img/taza-finca.jpg', alt: 'Café en la taza de Finca Paraíso frente a la presa', w: 828, h: 1085, cat: ['presa'] },
  { src: '/img/bano-presa.jpg', alt: 'Baño en la presa con chaleco salvavidas', w: 1200, h: 1600, cat: ['incluido'] },
  { src: '/img/glamping-la-casita.jpg', alt: 'Glamping La Casita', w: 720, h: 1280, cat: ['glamping'], extra: 'La Casita · RD$5,500 la noche', href: '/glamping' },
  { src: '/img/pesca-presa.jpg', alt: 'Pesca desde la orilla', w: 828, h: 1464, cat: ['incluido'] },
  { src: '/img/carpa-orilla-nubes.jpg', alt: 'Casa de campaña a la orilla de la presa', w: 960, h: 1280, cat: ['camping'] },
  { src: '/img/masaje-carpa.jpg', alt: 'Área de masajes con cortinas blancas', w: 960, h: 1280, cat: ['extras'], extra: 'Masaje · desde RD$400', href: '/masajes' },
  { src: '/img/atardecer-orilla.jpg', alt: 'Atardecer a la orilla de la presa', w: 828, h: 1078, cat: ['presa'] },
  { src: '/img/presa-amanecer.jpg', alt: 'Amanecer en la presa con los botes en la orilla', w: 960, h: 1280, cat: ['presa'] },
  { src: '/img/camping-arboles.jpg', alt: 'Casas de campaña y hamacas bajo los árboles', w: 1200, h: 1600, cat: ['camping'] },
  { src: '/img/cafe-fogata.jpg', alt: 'Café de la mañana en el área de fogata', w: 960, h: 1280, cat: ['incluido'] },
  { src: '/img/descanso-sombra.jpg', alt: 'Descanso a la sombra frente al agua', w: 900, h: 1600, cat: ['presa'] },
  { src: '/img/camping-colores.jpg', alt: 'Casas de campaña de colores frente al agua', w: 960, h: 1280, cat: ['camping'] },
  { src: '/img/camping-sendero.jpg', alt: 'Sendero entre las casas de campaña y las hamacas', w: 960, h: 1280, cat: ['camping'] },
  { src: '/img/glamping-rancho.jpg', alt: 'Glamping con techo de cana y sillas rojas', w: 1290, h: 1526, cat: ['glamping'] },
];

/** Bodas y eventos en la finca. */
export const WEDDINGS: Photo[] = [
  { src: '/img/boda-ceremonia.jpg', alt: 'Ceremonia de boda al aire libre junto a la presa', w: 1290, h: 1356 },
  { src: '/img/boda-damas.jpg', alt: 'La novia y sus damas con sombrillas frente a la presa y las montañas', w: 1144, h: 1436 },
  { src: '/img/boda-invitados.jpg', alt: 'Invitados con sombrillas blancas mirando la ceremonia', w: 1290, h: 1316 },
  { src: '/img/boda-ramo.jpg', alt: 'Lanzamiento del ramo frente a la presa', w: 1131, h: 1468 },
  { src: '/img/boda-novios.jpg', alt: 'Los novios caminando hacia la presa', w: 1166, h: 1439 },
];
