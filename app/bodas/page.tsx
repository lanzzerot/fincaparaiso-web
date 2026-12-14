import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Gallery } from '@/components/Gallery';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { Icon } from '@/components/Icon';
import { WEDDINGS } from '@/lib/gallery';
import { SITE, WEDDING_PLANS, waLink } from '@/lib/site';
import { pageMeta, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Bodas en la Presa Rincón, Bonao',
  description: 'Celebra tu boda o evento al aire libre en Finca Paraíso, Jayaco, Bonao: ceremonia frente a la Presa Rincón y las montañas, rodeada de naturaleza. Cotiza por WhatsApp.',
  path: '/bodas',
});

const MSG = 'Hola Finca Paraíso, quiero información para celebrar una boda/evento en la finca. Fecha tentativa: ___. Cantidad de invitados: ___.';

const POINTS: { icon: Parameters<typeof Icon>[0]['name']; title: string; text: string }[] = [
  { icon: 'presa', title: 'Ceremonia frente a la Presa Rincón', text: 'Un área abierta a la orilla del agua, con las montañas de fondo y los árboles dando sombra.' },
  { icon: 'hoja', title: 'Rodeados de naturaleza', text: 'Grama, árboles y ranchos de cana: un escenario natural que no necesita mucha decoración.' },
  { icon: 'carpa', title: 'Tus invitados se pueden quedar', text: 'Combina la celebración con camping o glamping para que la fiesta siga al día siguiente.' },
  { icon: 'olla', title: 'Comida tipo buffet', text: 'Servicio de comida tipo buffet para tus invitados, incluido en los dos planes.' },
];

export default function BodasPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'EventVenue',
    name: `${SITE.name} — Bodas y eventos`,
    url: `${SITE_URL}/bodas`,
    image: WEDDINGS.map((p) => SITE_URL + p.src),
    address: { '@type': 'PostalAddress', addressLocality: 'Jayaco, Bonao', addressRegion: 'Monseñor Nouel', addressCountry: 'DO' },
    telephone: '+1-' + SITE.whatsappDisplay,
    parentOrganization: { '@id': `${SITE_URL}/#negocio` },
  };
  const hero = WEDDINGS[1];
  return (
    <>
      <BreadcrumbLd name="Bodas y eventos" path="/bodas" />
      <JsonLd data={ld} />
      <section className="page-hero">
        <div className="wrap page-hero__in">
          <div>
            <p className="crumb"><Link href="/">Inicio</Link> / Bodas y eventos</p>
            <p className="fp-eyebrow">Bodas y eventos</p>
            <h1>Tu boda a orillas de la Presa Rincón, Bonao</h1>
            <p className="lead">Di «sí» frente al agua y las montañas de Jayaco. Nos encargamos de todo: wedding planner, montaje, decoración y comida, con el Plan básico o el Plan full.</p>
            <div className="chips" style={{ gap: 12 }}>
              <a className="fp-btn fp-btn--sun" href={waLink(MSG)} target="_blank" rel="noopener"><Icon name="mensaje" className="i" />Cotizar mi boda por WhatsApp</a>
            </div>
          </div>
          <Image src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} sizes="(max-width: 820px) 100vw, 50vw" style={{ objectPosition: '50% 62%' }} priority />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head sec-head--c">
            <h2 className="h-sec">Un escenario natural para celebrar</h2>
            <div className="fp-divider" role="presentation"><Icon name="hoja" className="i" /></div>
          </div>
          <ul className="fp-features wedd">
            {POINTS.map((p) => (
              <li key={p.title} className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name={p.icon} /></span><b>{p.title}</b><span>{p.text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--sunk" aria-labelledby="bodas-planes">
        <div className="wrap">
          <div className="sec-head sec-head--c">
            <p className="fp-eyebrow">Planes de boda</p>
            <h2 className="h-sec" id="bodas-planes">Elige cómo quieres celebrar</h2>
            <p className="lead">Dos planes con todo organizado por nosotros. Cuéntanos la fecha y la cantidad de invitados y te enviamos la cotización.</p>
          </div>
          <div className="plans">
            {WEDDING_PLANS.map((pl) => {
              const full = pl.id === 'full';
              const msg = `Hola Finca Paraíso, quiero cotizar el ${pl.name} para mi boda. Fecha tentativa: ___. Cantidad de invitados: ___.`;
              return (
                <article key={pl.id} className={'fp-plan' + (full ? ' fp-plan--featured' : '')}>
                  {full && <span className="fp-plan__ribbon fp-badge fp-badge--sun">Todo incluido</span>}
                  <div className="fp-plan__body">
                    <p className="fp-eyebrow">Bodas</p>
                    <h3 className="fp-plan__name">{pl.name}</h3>
                    <ul className="wplan">
                      {pl.items.map((it, i) => (
                        <li key={it} className={full && i >= 5 ? 'is-extra' : undefined}><Icon name="check" />{it}{full && i >= 5 && <small>Solo en Plan full</small>}</li>
                      ))}
                    </ul>
                    <p className="small">Precio según fecha y cantidad de invitados.</p>
                    <div className="fp-plan__cta">
                      <a className={'fp-btn fp-btn--block' + (full ? ' fp-btn--sun' : '')} href={waLink(msg)} target="_blank" rel="noopener"><Icon name="mensaje" className="i" />Cotizar {pl.name}</a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="bodas-gal">
        <div className="wrap">
          <div className="sec-head sec-head--c">
            <p className="fp-eyebrow">Bodas en Finca Paraíso</p>
            <h2 className="h-sec" id="bodas-gal">Así se celebra aquí</h2>
            <p className="lead">Fotos reales de una boda en la finca. Toca una foto para verla en grande.</p>
          </div>
          <Gallery photos={WEDDINGS} />
        </div>
      </section>

      <section className="band band--sunk">
        <div className="wrap sec-head sec-head--c" style={{ marginBottom: 0 }}>
          <h2 className="fp-brush">Hablemos de tu evento</h2>
          <p className="lead">Cuéntanos la fecha, la cantidad de invitados y qué tienes en mente, y te enviamos una propuesta.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a className="fp-btn fp-btn--sun" href={waLink(MSG)} target="_blank" rel="noopener"><Icon name="mensaje" className="i" />WhatsApp {SITE.whatsappDisplay}</a>
            <Link className="fp-btn" href="/estadia#reglas">Ver reglas de la finca</Link>
          </div>
        </div>
      </section>
    </>
  );
}
