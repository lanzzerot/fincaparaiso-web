'use client';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { EXTRAS, GROUP_DISCOUNT, MASSAGES, MASSAGE_MIN, MASSAGE_PARTNER, PLANS, PRICES, SITE, money, waLink, type Exp, type PlanId, type PerUnit } from '@/lib/site';
import { DEFAULT_QUOTE, MAX_NIGHTS_GROUP, OPEN_GROUP, calc, fmtDate, isOpenGroup, localISO, message, nightsOf, title, type QuoteState } from '@/lib/quote';
import { Icon } from './Icon';

const KEY = 'fp-quote';
type Num = 'ad' | 'ni' | 'pe' | 'ea';

function Stepper({ k, q, set, label, max = 99 }: { k: Num; q: QuoteState; set: (p: Partial<QuoteState>) => void; label: string; max?: number }) {
  const min = k === 'ad' ? 1 : 0;
  return (
    <div className="fp-stepper">
      <button type="button" aria-label={`Quitar ${label}`} disabled={q[k] <= min} onClick={() => set({ [k]: Math.max(min, q[k] - 1) } as Partial<QuoteState>)}>−</button>
      <output>{q[k]}</output>
      <button type="button" aria-label={`Agregar ${label}`} disabled={q[k] >= max} onClick={() => set({ [k]: Math.min(max, q[k] + 1) } as Partial<QuoteState>)}>+</button>
    </div>
  );
}

export function Quote() {
  const params = useSearchParams();
  const [q, setQ] = useState<QuoteState>(DEFAULT_QUOTE);
  const [toast, setToast] = useState('');
  const [minDate, setMinDate] = useState('');
  const sumRef = useRef<HTMLElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    let base = DEFAULT_QUOTE;
    try { const v = localStorage.getItem(KEY); if (v) base = { ...DEFAULT_QUOTE, ...JSON.parse(v) }; } catch {}
    const plan = params.get('plan');
    if (plan && plan in PRICES) base = { ...base, plan: plan as PlanId, exp: PRICES[plan as PlanId].exp };
    if (plan === 'comidas') base = { ...base, meals: true, ...(base.exp === 'pasadia' ? { exp: 'camping' as Exp, plan: 'camping-sencillo' as PlanId } : {}) };
    setQ(base); setMinDate(localISO(new Date())); loaded.current = true;
    if (window.location.hash === '#masajes') window.setTimeout(() => document.getElementById('masajes')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
  }, [params]);

  useEffect(() => {
    if (!loaded.current) return;
    const { name, phone, note, ...rest } = q; void name; void phone; void note;
    try { localStorage.setItem(KEY, JSON.stringify(rest)); } catch {}
  }, [q]);

  const set = (p: Partial<QuoteState>) => setQ((prev) => ({ ...prev, ...p }));
  const c = calc(q);
  const pd = q.exp === 'pasadia', gl = q.exp === 'glamping';
  const plan = PLANS[q.exp].find((x) => x[0] === q.plan);
  const cap = gl && PRICES[q.plan].kind === 'unit' ? (PRICES[q.plan] as PerUnit).cap : 99;
  useEffect(() => {
    if (q.ad + q.ni > cap) { const ni = Math.max(0, Math.min(q.ni, cap - 1)); setQ((p) => ({ ...p, ni, ad: Math.max(1, cap - ni) })); }
  }, [cap, q.ad, q.ni]);
  const msg = message(q);

  const flash = (t: string) => { setToast(t); window.setTimeout(() => setToast(''), 2200); };
  const copy = async () => { try { await navigator.clipboard.writeText(msg); flash('Cotización copiada'); } catch { flash('No se pudo copiar: usa el botón de WhatsApp'); } };

  return (
    <>
      <div className="q">
        <form onSubmit={(e) => e.preventDefault()} noValidate>
          <fieldset>
            <legend><b>1</b>¿Qué experiencia quieres?</legend>
            <div className="fp-chips" role="group" aria-label="Experiencia">
              {([['camping', 'Camping', 'carpa'], ['glamping', 'Glamping', 'cabana'], ['pasadia', 'Pasadía', 'sol']] as const).map(([e, l, ic]) => (
                <button key={e} type="button" className="fp-chip" aria-pressed={q.exp === e} onClick={() => set({ exp: e, plan: PLANS[e][e === 'camping' ? 1 : 0][0] })}><Icon name={ic} />{l}</button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend><b>2</b>Plan</legend>
            <div className="fp-chips" role="group" aria-label="Plan">
              {PLANS[q.exp].map(([id, l]) => (
                <button key={id} type="button" className="fp-chip" aria-pressed={q.plan === id} onClick={() => set({ plan: id })}>{l}</button>
              ))}
            </div>
            <p className="small">{plan?.[2]}</p>
          </fieldset>

          <fieldset>
            <legend><b>3</b>Fecha{pd ? '' : ' y noches'}</legend>
            <div className="two">
              <label className="fp-field"><span>Fecha de {pd ? 'visita' : 'llegada'}</span>
                <input type="date" min={minDate} value={q.date} onChange={(e) => set({ date: e.target.value })} />
                <small>{q.date ? fmtDate(q.date) : isOpenGroup(q) ? 'Cualquier día de la semana.' : 'Viernes, sábado, domingo o lunes feriado.'}</small>
              </label>
              {!pd && (
                <div className="fp-field"><span>Noches</span>
                  {isOpenGroup(q) ? (
                    <div className="fp-stepper" style={{ alignSelf: 'flex-start' }}>
                      <button type="button" aria-label="Quitar noche" disabled={q.n <= 1} onClick={() => set({ n: Math.max(1, q.n - 1) })}>−</button>
                      <output>{q.n}</output>
                      <button type="button" aria-label="Agregar noche" disabled={q.n >= MAX_NIGHTS_GROUP} onClick={() => set({ n: Math.min(MAX_NIGHTS_GROUP, q.n + 1) })}>+</button>
                    </div>
                  ) : (
                    <div className="fp-chips" role="group" aria-label="Noches">
                      {([1, 2] as const).map((n) => (
                        <button key={n} type="button" className="fp-chip" aria-pressed={nightsOf(q) === n} onClick={() => set({ n })}><Icon name="luna" />{n} noche{n > 1 ? 's' : ''}</button>
                      ))}
                    </div>
                  )}
                  <small>{isOpenGroup(q) ? `Grupo de más de ${OPEN_GROUP} personas: elige las noches y los días que quieran.` : `Viernes a domingo, 1 o 2 noches. Grupos de más de ${OPEN_GROUP} personas pueden elegir más noches y otros días.`}</small>
                </div>
              )}
            </div>
          </fieldset>

          <fieldset>
            <legend><b>4</b>¿Cuántos van?</legend>
            <div className="ppl">
              <div><span>Adultos{cap < 99 && <small>Máximo {cap} personas en total</small>}</span><Stepper k="ad" q={q} set={set} label="adulto" max={cap - q.ni} /></div>
              <div><span>Niños</span><Stepper k="ni" q={q} set={set} label="niño" max={cap - q.ad} /></div>
              <div><span>Mascotas<small>Máx. 2 por grupo de 8</small></span><Stepper k="pe" q={q} set={set} label="mascota" /></div>
            </div>
          </fieldset>

          <fieldset>
            <legend><b>5</b>Extras</legend>
            {!pd ? (
              <label className="opt"><input type="checkbox" checked={q.meals} onChange={(e) => set({ meals: e.target.checked })} /><span><strong>Combo de las 3 comidas</strong> · RD$1,700 por persona<small>Cena, desayuno y almuerzo a leña. Mínimo grupos de 10.</small></span></label>
            ) : (
              <label className="opt"><input type="checkbox" checked={q.pdMeals} onChange={(e) => set({ pdMeals: e.target.checked })} /><span><strong>Quiero que cocinen para el grupo</strong><small>Para grupos de 15 o más; menú y precio a cotizar.</small></span></label>
            )}
            {!pd && (
              <div className="ppl"><div><span>Early check in<small>RD$300 por persona</small></span><Stepper k="ea" q={q} set={set} label="persona de early check in" /></div></div>
            )}
            <div className="fp-field" id="masajes"><span>Masajes con {MASSAGE_PARTNER} <small style={{ display: 'inline' }}>· mínimo {MASSAGE_MIN} personas</small></span>
              <div className="ppl">
                {MASSAGES.map((m) => {
                  const k = q.ms?.[m.id] ?? 0;
                  const setK = (v: number) => set({ ms: { ...q.ms, [m.id]: Math.max(0, Math.min(99, v)) } });
                  return (
                    <div key={m.id}><span>{m.name}<small>{m.minutes} min · {money(m.price)}</small></span>
                      <div className="fp-stepper">
                        <button type="button" aria-label={`Quitar masaje ${m.name}`} disabled={k <= 0} onClick={() => setK(k - 1)}>−</button>
                        <output>{k}</output>
                        <button type="button" aria-label={`Agregar masaje ${m.name}`} onClick={() => setK(k + 1)}>+</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="fp-field"><span>Actividades con costo extra <small style={{ display: 'inline' }}>· cantidad de personas</small></span>
              <div className="ppl">
                {EXTRAS.map((x) => {
                  const k = q.ac?.[x.id] ?? 0;
                  const setK = (v: number) => set({ ac: { ...q.ac, [x.id]: Math.max(0, Math.min(99, v)) } });
                  return (
                    <div key={x.id}><span>{x.label}<small>{money(x.price)} p/p · {x.minutes} min · {x.note}</small></span>
                      <div className="fp-stepper">
                        <button type="button" aria-label={`Quitar ${x.label}`} disabled={k <= 0} onClick={() => setK(k - 1)}>−</button>
                        <output>{k}</output>
                        <button type="button" aria-label={`Agregar ${x.label}`} onClick={() => setK(k + 1)}>+</button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <small>Grupos de {GROUP_DISCOUNT.min}+ personas: {GROUP_DISCOUNT.pct}% de descuento. Desde {GROUP_DISCOUNT.staffMin}: {GROUP_DISCOUNT.pct}% + {GROUP_DISCOUNT.staffFree} staff gratis.</small>
            </div>
          </fieldset>

          <fieldset>
            <legend><b>6</b>Tus datos</legend>
            <div className="two">
              <label className="fp-field"><span>Nombre</span><input autoComplete="name" placeholder="Tu nombre" value={q.name} onChange={(e) => set({ name: e.target.value })} /></label>
              <label className="fp-field"><span>Teléfono</span><input type="tel" autoComplete="tel" placeholder="809 000 0000" value={q.phone} onChange={(e) => set({ phone: e.target.value })} /></label>
            </div>
            <label className="fp-field"><span>Comentario <small style={{ display: 'inline' }}>(opcional)</small></span><textarea rows={3} placeholder="Celebración, alergias, hora estimada de llegada…" value={q.note} onChange={(e) => set({ note: e.target.value })} /></label>
          </fieldset>
        </form>

        <aside className="sum" id="sum" ref={sumRef} aria-live="polite">
          <h2>Tu cotización</h2>
          <p style={{ fontWeight: 600 }}>{title(q)}</p>
          <table><tbody>{c.rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{typeof r[1] === 'number' ? money(r[1]) : r[1]}</td></tr>)}</tbody></table>
          <div className="tot"><span>Total estimado</span><strong>{money(c.total)}</strong></div>
          {c.warn.length > 0 && <ul className="warn">{c.warn.map((w) => <li key={w}><Icon name="alerta" /><span>{w}</span></li>)}</ul>}
          <div className="acts2">
            <a className="fp-btn fp-btn--sun fp-btn--block" href={waLink(msg)} target="_blank" rel="noopener"><Icon name="mensaje" className="i" />Enviar por WhatsApp</a>
            <button type="button" className="fp-btn fp-btn--light fp-btn--block" onClick={copy}>Copiar cotización</button>
          </div>
          <p className="muted">Al reservar aceptas las <a href="/estadia#reglas" style={{ color: '#F7D57A' }}>reglas de la finca</a>.</p>
          <p className="muted">Se envía al WhatsApp {SITE.whatsappDisplay}. Pago por transferencia a nombre de {SITE.payee}. El pago no aplica devolución; cambio de fecha avisando con 3 días o más de antelación, válido por 3 meses. <a href="/estadia#cancelacion" style={{ color: '#F7D57A' }}>Política de cancelación</a>.</p>
        </aside>
      </div>
      <div className="mbar"><span>Total estimado<strong>{money(c.total)}</strong></span><button type="button" className="fp-btn fp-btn--sun fp-btn--sm" onClick={() => sumRef.current?.scrollIntoView({ behavior: 'smooth' })}>Ver cotización</button></div>
      <div className={'toast' + (toast ? ' on' : '')} role="status">{toast}</div>
    </>
  );
}
