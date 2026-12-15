/* Datos del negocio: precios, planes, contenido. Editar aquí. */

export const SITE = {
  name: 'Finca Paraíso',
  tagline: 'Proyecto ecológico',
  // WhatsApp que recibe TODAS las cotizaciones y consultas (código de país + número, solo dígitos)
  whatsapp: '18099404545',
  whatsappDisplay: '809-940-4545',
  instagram: '', // usuario sin @ (vacío = oculto)
  location: 'Presa Rincón, Jayaco, Bonao, República Dominicana',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jayaco%2C%20Bonao%2C%20Rep%C3%BAblica%20Dominicana',
  payee: 'Indy Pou',
};

export type Exp = 'camping' | 'glamping' | 'pasadia';
export type PlanId = 'camping-libre' | 'camping-sencillo' | 'glamping-casita' | 'glamping-mansion' | 'glamping-ambos' | 'pasadia';

export type PerPerson = { kind: 'person'; exp: Exp; name: string; ad: Record<1 | 2, number>; ni: Record<1 | 2, number> };
export type PerUnit = { kind: 'unit'; exp: Exp; name: string; unit: Record<1 | 2, number>; cap: number };
export type DayPass = { kind: 'day'; exp: Exp; name: string; ad: number; ni: number };
export type Price = PerPerson | PerUnit | DayPass;

export const PRICES: Record<PlanId, Price> = {
  'camping-libre': { kind: 'person', exp: 'camping', name: 'Camping Libre', ad: { 1: 1000, 2: 1500 }, ni: { 1: 750, 2: 1125 } },
  'camping-sencillo': { kind: 'person', exp: 'camping', name: 'Camping Sencillo', ad: { 1: 2000, 2: 3500 }, ni: { 1: 1500, 2: 2625 } },
  'glamping-casita': { kind: 'unit', exp: 'glamping', name: 'Glamping La Casita', unit: { 1: 5500, 2: 10500 }, cap: 2 },
  'glamping-mansion': { kind: 'unit', exp: 'glamping', name: 'Glamping La Mansión', unit: { 1: 10000, 2: 17000 }, cap: 4 },
  'glamping-ambos': { kind: 'unit', exp: 'glamping', name: 'Glamping La Casita + La Mansión', unit: { 1: 15500, 2: 27500 }, cap: 6 },
  pasadia: { kind: 'day', exp: 'pasadia', name: 'Pasadía', ad: 800, ni: 800 },
};

export const PLANS: Record<Exp, [PlanId, string, string][]> = {
  camping: [['camping-libre', 'Libre', 'Traes tu casa de acampar'], ['camping-sencillo', 'Sencillo', 'Casa de campaña y colchón incluidos']],
  glamping: [['glamping-casita', 'La Casita', 'Glamping para 2'], ['glamping-mansion', 'La Mansión', 'Glamping para 4'], ['glamping-ambos', 'Los dos', 'La Casita + La Mansión, hasta 6 personas']],
  pasadia: [['pasadia', 'Pasadía', '9:00 a.m. a 5:00 p.m.']],
};

export const MEAL_PRICE = 1700;
export const MEAL_MIN = 10;
export const PASADIA_MEAL_MIN = 15;
export const EARLY_PRICE = 300;

/* Actividades con costo extra (precio por persona por vuelta) */
export const EXTRAS = [
  { id: 'bote', label: 'Paseo en bote de remo', icon: 'bote', price: 250, minutes: 20, note: 'Hasta 4 personas por bote' },
  { id: 'caballo', label: 'Paseo a caballo', icon: 'herradura', price: 250, minutes: 20, note: '1 caballo disponible' },
  { id: 'paddle', label: 'Paddle', icon: 'remo', price: 400, minutes: 40, note: '2 paddles disponibles' },
] as const;
export type ExtraId = (typeof EXTRAS)[number]['id'];

/* Descuentos por grupo (sobre la estadía; no aplica a masajes) */
export const GROUP_DISCOUNT = { min: 20, pct: 10, staffMin: 30, staffFree: 2 };

/* Masajes con Nature Massage (aliado). Mínimo 5 personas por reserva de masajes. */
export const MASSAGE_PARTNER = 'Nature Massage';
export const MASSAGE_MIN = 5;
export const MASSAGES = [
  { id: 'relajante', name: 'Relajante', label: 'Masaje relajante', minutes: 45, price: 2500 },
  { id: 'descontracturante', name: 'Descontracturante', label: 'Masaje descontracturante', minutes: 45, price: 3000 },
  { id: 'descarga', name: 'Descarga muscular superior', label: 'Descarga muscular superior', minutes: 30, price: 2000 },
  { id: 'facial', name: 'Masaje facial', label: 'Masaje facial', minutes: 15, price: 400 },
] as const;
export type MassageId = (typeof MASSAGES)[number]['id'];

/* Reglas de la finca */
export const RULES: [string, string][] = [
  ['presa', 'No acceder a la presa después de las 6:30 p.m.'],
  ['sin-musica', 'No está permitida la música en la enramada; en las demás áreas, máximo hasta las 10:30 p.m.'],
  ['bocina', 'Solo se permiten bocinas pequeñas, para conservar la paz del ambiente.'],
  ['olla', 'Debes fregar todos los utensilios utilizados si no has adquirido el servicio de comida.'],
  ['escudo', 'Eres responsable de cubrir el costo de cualquier objeto dañado por tu persona.'],
  ['basura', 'Recoge tus desechos y tu producción de basura.'],
  ['botella', 'Evita el uso de plástico desechable en nuestras instalaciones.'],
  ['calma', 'Respeta el descanso de los demás clientes.'],
];

/* Planes de bodas (precio a cotizar) */
export const WEDDING_PLANS = [
  { id: 'basico', name: 'Plan básico', items: ['Instalaciones', 'Wedding planner', 'Montaje y mobiliario', 'Decoración', 'Servicio de comida'] },
  { id: 'full', name: 'Plan full', items: ['Instalaciones', 'Wedding planner', 'Montaje y mobiliario', 'Decoración', 'Servicio de comida', 'Maestría de ceremonia', 'Música en vivo', 'Cobertura fotográfica'] },
] as const;

export const PACK = ['Bulto o mochila', 'Foco y abanico portátil', 'Bloqueador solar', 'Repelente', 'Productos de aseo', 'Toalla y sábanas', 'Tenis o crocs', 'Silla de playa', 'Traje de baño', 'Neverita con hielo', 'Snack', 'Medicamentos'];

export const CANCEL_POLICY: [string, string][] = [
  ['Con 3 días o más de antelación', 'Las cancelaciones deberán notificarse con un mínimo de 3 días de antelación a la fecha reservada. En estos casos no se realizan devoluciones de dinero; únicamente se permite un cambio de fecha, sujeto a disponibilidad y válido por un período de 3 meses.'],
  ['Con 1 o 2 días de antelación', 'Las cancelaciones realizadas con 1 o 2 días de antelación no tendrán derecho a cambio de fecha, excepto cuando se presenten documentos que justifiquen motivos de salud.'],
  ['Por condiciones climáticas', 'Si se presentan condiciones climáticas desfavorables que representen un riesgo para nuestros visitantes o impidan el acceso y el desarrollo seguro de las actividades, Finca Paraíso podrá suspender las operaciones. Las reservaciones afectadas podrán reprogramarse sin penalidad ni cargos adicionales, a solicitud del huésped y sujetas a disponibilidad, dentro de los próximos 3 meses.'],
];

export const FAQ: [string, string][] = [
  ['¿Qué días abren?', 'De viernes a domingo y lunes feriados, siempre bajo reserva previa. Para grupos de más de 5 personas abrimos cualquier día.'],
  ['¿Con cuánto tiempo debo reservar?', 'De 5 a 3 días antes, a más tardar el jueves. Si es el mismo día, solo si confirmas el pago de inmediato.'],
  ['¿Cómo se paga?', 'Por transferencia a nuestras cuentas a nombre de Indy Pou. Te compartimos los datos por WhatsApp al confirmar disponibilidad.'],
  ['¿Puedo quedarme más de 2 noches u otros días?', 'Normalmente abrimos de viernes a domingo (hasta 2 noches) y lunes feriados. Para grupos de más de 5 personas abrimos las noches y los días que quieran: elige las noches en el cotizador y te confirmamos por WhatsApp.'],
  ['¿Tienen descuentos para grupos?', 'Sí. Grupos de 20 personas en adelante tienen 10% de descuento. A partir de 30 personas, 10% de descuento y 2 staff gratis. El cotizador lo aplica solo.'],
  ['¿Cuánto cuestan el bote, el caballo y el paddle?', 'Paseo en bote de remo RD$250 por persona (20 min, hasta 4 por bote), paseo a caballo RD$250 por persona (20 min, 1 caballo) y paddle RD$400 por persona (40 min, 2 disponibles).'],
  ['¿Puedo cancelar o cambiar la fecha?', 'No hay devolución de dinero. Si avisas con 3 días o más de antelación, puedes cambiar la fecha (sujeto a disponibilidad, válido por 3 meses). Con 1 o 2 días de antelación no aplica cambio de fecha, salvo con documentos que justifiquen motivos de salud. Si suspendemos por mal tiempo, reprogramas sin cargos dentro de los próximos 3 meses.'],
  ['¿A qué hora es el check in?', 'Check in y check out a las 3:00 p.m.: 24 horas para disfrutar del Paraíso. Si quieres llegar antes, el early check in cuesta RD$300 por persona. La pasadía es de 9:00 a.m. a 5:00 p.m.'],
  ['¿Qué diferencia hay entre Camping Libre y Sencillo?', 'En Libre traes tu propia casa de acampar. En Sencillo te damos casa de campaña y colchón inflable. Ambos incluyen kayak, pesca, baño en la presa, cocina, BBQ, horno de pizza, fogata, hamacas y dominó.'],
  ['¿Qué incluye el glamping?', 'Glamping en área exclusiva y privada con cama, sábana y toallas, fogata, kayak, pesca, cocina a gas con utensilios, baño y ducha privados, parqueo y acceso a toda la finca. La Casita es para 2 personas y La Mansión para 4.'],
  ['¿Hay luz eléctrica?', 'No. La finca no cuenta con energía eléctrica: trae cargador portátil, foco y abanico portátil en temporada de calor.'],
  ['¿Puedo llevar a mi mascota?', 'Sí, máximo 2 mascotas pequeñas por grupo de 8 personas. Deben estar donde no molesten a otros huéspedes, debes recoger sus heces y en la noche deben estar amarradas.'],
  ['¿Cómo llego?', 'Enviamos la ubicación al confirmar el pago. Hay 2.5 km de camino no asfaltado: entran todos los vehículos, mejor si es alto, y con mucha lluvia solo 4×4.'],
  ['¿Puedo cocinar?', 'Sí. El camping y la pasadía incluyen la cocina a leña, el BBQ, el horno de pizza y sus utensilios; solo friégalos al terminar. También ofrecemos el Combo de las 3 comidas a RD$1,700 por persona para grupos de 10 o más.'],
  ['¿El área es privada?', 'El camping es un área compartida con otros huéspedes. Si buscas privacidad, el glamping está en un área exclusiva.'],
  ['¿Hay horario para la música?', 'No se permite música en la enramada. En las demás áreas, máximo hasta las 10:30 p.m. y solo con bocinas pequeñas. Tampoco se puede acceder a la presa después de las 6:30 p.m.'],
  ['¿Se pueden hacer bodas o eventos?', 'Sí, frente a la presa. Tenemos dos planes: el Plan básico (instalaciones, wedding planner, montaje y mobiliario, decoración y servicio de comida) y el Plan full, que además incluye maestría de ceremonia, música en vivo y cobertura fotográfica. Escríbenos por WhatsApp con la fecha y la cantidad de invitados para cotizar.'],
  ['¿Ofrecen masajes?', 'Sí, con Nature Massage: Relajante (45 min) RD$2,500, Descontracturante (45 min) RD$3,000, Descarga muscular superior (30 min) RD$2,000 y Masaje facial (15 min) RD$400. Se reservan para un mínimo de 5 personas; agrégalos en el cotizador.'],
  ['¿Hay mosquitos o ranas?', 'Estamos junto a la presa: trae repelente, protector solar y ropa de manga larga. También aparecen ranas; si les tienes fobia, no te recomendamos reservar.'],
];

export const NAV = [
  { href: '/camping', label: 'Camping' },
  { href: '/glamping', label: 'Glamping' },
  { href: '/pasadia', label: 'Pasadía' },
  { href: '/comidas', label: 'Comidas' },
  { href: '/actividades', label: 'Actividades' },
  { href: '/masajes', label: 'Masajes' },
  { href: '/bodas', label: 'Bodas' },
  { href: '/estadia', label: 'Tu estadía' },
  { href: '/contacto', label: 'Contacto' },
];

export const money = (n: number) => (n < 0 ? '−' : '') + 'RD$' + Math.round(Math.abs(n)).toLocaleString('en-US');
export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
