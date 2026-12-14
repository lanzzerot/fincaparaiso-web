import { PRICES, MEAL_PRICE, MEAL_MIN, PASADIA_MEAL_MIN, EARLY_PRICE, MASSAGES, MASSAGE_MIN, EXTRAS, GROUP_DISCOUNT, money, type Exp, type PlanId, type MassageId, type ExtraId } from './site';

export type QuoteState = {
  exp: Exp; plan: PlanId; n: number; ad: number; ni: number; un: number; pe: number; ea: number;
  meals: boolean; pdMeals: boolean; x: string[]; ac: Partial<Record<ExtraId, number>>; ms: Partial<Record<MassageId, number>>; date: string;
  name: string; phone: string; note: string;
};

export const DEFAULT_QUOTE: QuoteState = {
  exp: 'camping', plan: 'camping-sencillo', n: 1, ad: 2, ni: 0, un: 1, pe: 0, ea: 0,
  meals: false, pdMeals: false, x: [], ac: {}, ms: {}, date: '', name: '', phone: '', note: '',
};

export type Row = [string, number | string];

const s = (k: number, one: string, many: string) => `${k} ${k === 1 ? one : many}`;

/** Grupos de más de este número de personas pueden elegir más noches y cualquier día. */
export const OPEN_GROUP = 5;
export const MAX_NIGHTS_STD = 2;
export const MAX_NIGHTS_GROUP = 30;
export const isOpenGroup = (q: Pick<QuoteState, 'ad' | 'ni'>) => q.ad + q.ni > OPEN_GROUP;
/** Noches efectivas: hasta 2 (vie–dom), o las que quieran si es grupo de más de 5. */
export const nightsOf = (q: QuoteState) => Math.max(1, Math.min(q.n, isOpenGroup(q) ? MAX_NIGHTS_GROUP : MAX_NIGHTS_STD));
/** Precio por n noches: tabla de 1 y 2 noches; desde la 3.ª se suma la diferencia entre 2 y 1 noche (noche adicional). */
export const priceFor = (t: Record<1 | 2, number>, n: number) => (n <= 2 ? t[n as 1 | 2] : t[2] + (n - 2) * (t[2] - t[1]));
export const localISO = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parseDate = (v: string) => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
export const fmtDate = (v: string) => parseDate(v).toLocaleDateString('es-DO', { weekday: 'long', day: 'numeric', month: 'long' });

export function calc(q: QuoteState) {
  const rows: Row[] = [];
  const warn: string[] = [];
  const people = q.ad + q.ni;
  const n = nightsOf(q);
  const open = isOpenGroup(q);
  const P = PRICES[q.plan];

  if (P.kind === 'person') {
    rows.push([`${s(q.ad, 'adulto', 'adultos')} × ${money(priceFor(P.ad, n))} (${s(n, 'noche', 'noches')})`, q.ad * priceFor(P.ad, n)]);
    if (q.ni) rows.push([`${s(q.ni, 'niño', 'niños')} × ${money(priceFor(P.ni, n))}`, q.ni * priceFor(P.ni, n)]);
  } else if (P.kind === 'unit') {
    rows.push([`${P.name} (${s(n, 'noche', 'noches')})`, priceFor(P.unit, n)]);
    if (people > P.cap) warn.push(`${P.name} es para máximo ${P.cap} personas.`);
  } else if (P.ad === P.ni) {
    rows.push([`${s(people, 'persona', 'personas')} × ${money(P.ad)}`, people * P.ad]);
  } else {
    rows.push([`${s(q.ad, 'adulto', 'adultos')} × ${money(P.ad)}`, q.ad * P.ad]);
    if (q.ni) rows.push([`${s(q.ni, 'niño', 'niños')} × ${money(P.ni)}`, q.ni * P.ni]);
  }

  if (q.exp !== 'pasadia' && q.meals) {
    rows.push([`Combo 3 comidas × ${people}`, people * MEAL_PRICE]);
    if (people < MEAL_MIN) warn.push(`El Combo de las 3 comidas es para grupos de ${MEAL_MIN} personas o más.`);
  }
  if (q.exp === 'pasadia' && q.pdMeals) {
    rows.push(['Comida para el grupo', 'A cotizar']);
    if (people < PASADIA_MEAL_MIN) warn.push(`Cocinamos en pasadía para grupos de ${PASADIA_MEAL_MIN} personas o más.`);
  }
  const ea = Math.min(q.ea, people);
  if (q.exp !== 'pasadia' && ea) rows.push([`Early check in × ${ea}`, ea * EARLY_PRICE]);
  for (const x of EXTRAS) {
    const k = q.ac?.[x.id] ?? 0;
    if (k) rows.push([`${k} × ${x.label} (${x.minutes} min)`, k * x.price]);
  }
  const stay = rows.reduce((a, r) => a + (typeof r[1] === 'number' ? r[1] : 0), 0);
  let massages = 0;
  for (const m of MASSAGES) {
    const k = q.ms?.[m.id] ?? 0;
    if (k) { rows.push([`${k} × ${m.label} (${m.minutes} min)`, k * m.price]); massages += k; }
  }
  if (massages > 0 && massages < MASSAGE_MIN) warn.push(`Los masajes se reservan para un mínimo de ${MASSAGE_MIN} personas (llevas ${massages}).`);
  if (q.pe) {
    rows.push([s(q.pe, 'mascota', 'mascotas'), 'Sin costo']);
    const max = 2 * Math.ceil(people / 8);
    if (q.pe > max) warn.push(`Aceptamos máximo 2 mascotas por grupo de 8 personas (${max} para ${people}).`);
  }
  if (q.exp === 'camping' && people > 80) warn.push('El camping tiene capacidad para 80 personas.');
  if (q.date) {
    const d = parseDate(q.date), dow = d.getDay();
    if (!open) {
      if (![5, 6, 0, 1].includes(dow)) warn.push(`Abrimos de viernes a domingo y lunes feriados. Para otros días, el grupo debe ser de más de ${OPEN_GROUP} personas.`);
      else if (dow === 1) warn.push('Los lunes abrimos solo si son feriados.');
      if (q.exp !== 'pasadia' && n === 2 && dow === 0) warn.push('Dos noches desde el domingo solo aplica si el lunes es feriado.');
    }
    const days = Math.round((d.getTime() - parseDate(localISO(new Date())).getTime()) / 864e5);
    if (days < 0) warn.push('La fecha elegida ya pasó.');
    else if (days < 3) warn.push('Reservamos de 5 a 3 días antes; para fechas cercanas el pago debe confirmarse de inmediato.');
  }
  if (q.exp !== 'pasadia' && n > 2) warn.push('Más de 2 noches: el precio de cada noche adicional es estimado y te lo confirmamos por WhatsApp.');
  if (!open && q.n > MAX_NIGHTS_STD && q.exp !== 'pasadia') warn.push(`Más de 2 noches solo para grupos de más de ${OPEN_GROUP} personas; calculamos ${MAX_NIGHTS_STD} noches.`);
  if (people >= GROUP_DISCOUNT.min && stay > 0) {
    rows.push([`Descuento grupo ${GROUP_DISCOUNT.pct}% (${people} personas)`, -Math.round(stay * GROUP_DISCOUNT.pct / 100)]);
    if (people >= GROUP_DISCOUNT.staffMin) rows.push([`${GROUP_DISCOUNT.staffFree} staff gratis`, 'Incluido']);
  }
  const total = rows.reduce((a, r) => a + (typeof r[1] === 'number' ? r[1] : 0), 0);
  return { P, rows, warn, total, people };
}

export function title(q: QuoteState) {
  return PRICES[q.plan].name + (q.exp !== 'pasadia' ? ` · ${s(nightsOf(q), 'noche', 'noches')}` : ' · 9:00 a.m. a 5:00 p.m.');
}

export function message(q: QuoteState) {
  const c = calc(q);
  const L = ['Hola Finca Paraíso, quiero reservar:', '', '• ' + title(q)];
  if (q.date) L.push('• Llegada: ' + fmtDate(q.date));
  L.push('• ' + s(q.ad, 'adulto', 'adultos') + (q.ni ? ', ' + s(q.ni, 'niño', 'niños') : '') + (q.pe ? ', ' + s(q.pe, 'mascota', 'mascotas') : ''));
  c.rows.forEach((r) => L.push('  - ' + r[0] + ': ' + (typeof r[1] === 'number' ? money(r[1]) : r[1])));
  L.push('', 'Total estimado: ' + money(c.total));
  if (q.name.trim()) L.push('Nombre: ' + q.name.trim());
  if (q.phone.trim()) L.push('Teléfono: ' + q.phone.trim());
  if (q.note.trim()) L.push('Nota: ' + q.note.trim());
  return L.join('\n');
}
