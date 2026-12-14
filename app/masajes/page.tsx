import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Gallery } from '@/components/Gallery';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { Icon } from '@/components/Icon';
import { GALLERY } from '@/lib/gallery';
import { MASSAGES, MASSAGE_MIN, MASSAGE_PARTNER, SITE, money, waLink } from '@/lib/site';
import { pageMeta, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Masajes al aire libre',
  description: `Masajes con ${MASSAGE_PARTNER} en Finca Paraíso, Bonao: relajante RD$2,500, descontracturante RD$3,000, descarga muscular RD$2,000 y facial RD$400. Mínimo ${MASSAGE_MIN} personas.`,
  path: '/masajes',
});

const PHOTOS = GALLERY.filter((p) => p.src.includes('/masaje-'));
const MSG = `Hola Finca Paraíso, quiero reservar masajes con ${MASSAGE_PARTNER} para un grupo de ___ personas. Fecha: ___.`;

export default function MasajesPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Masajes con ${MASSAGE_PARTNER}`,
    serviceType: 'Masajes',
    provider: { '@id': `${SITE_URL}/#negocio` },
    areaServed: 'Jayaco, Bonao',
    url: `${SITE_URL}/masajes`,
    offers: MASSAGES.map((m) => ({ '@type': 'Offer', name: `${m.label} (${m.minutes} min)`, price: m.price, priceCurrency: 'DOP' })),
  };
  const hero = PHOTOS.find((p) => p.src.includes('masaje-presa')) ?? PHOTOS[0];
  return (
    <>
      <BreadcrumbLd name="Masajes" path="/masajes" />
      <JsonLd data={ld} />
      <section className="page-hero">
        <div className="wrap page-hero__in">
          <div>
            <p className="crumb"><Link href="/">Inicio</Link> / Masajes</p>
            <p className="fp-eyebrow">Con {MASSAGE_PARTNER}</p>
            <h1>Masajes al aire libre en la Presa Rincón, Bonao</h1>
            <p className="lead">Conecta, relájate, renueva: cuerpo, mente y naturaleza. Masajes al aire libre, con la grama y la presa alrededor, durante tu estadía o pasadía.</p>
            <div className="chips">
              <span className="fp-badge fp-badge--sun">Desde RD$400</span>
              <span className="fp-badge"><Icon name="usuarios" />Mínimo {MASSAGE_MIN} personas</span>
            </div>
          </div>
          {hero && <Image src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} sizes="(max-width: 820px) 100vw, 50vw" style={{ objectPosition: '50% 35%' }} priority />}
        </div>
      </section>

      <section className="band">
        <div className="wrap massage">
          <div className="sec-head" style={{ margin: 0 }}>
            <h2 className="h-sec">Elige tu masaje</h2>
            <p className="lead">Precios por persona. Puedes combinar tipos dentro del mismo grupo.</p>
            <div className="fp-note"><Icon name="usuarios" /><p><strong>Mínimo {MASSAGE_MIN} personas</strong> por reserva de masajes (por ejemplo, 3 relajantes y 2 faciales). Te confirmamos el horario por WhatsApp.</p></div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="fp-btn fp-btn--sun" href="/reservar#masajes">Agregar a mi cotización <Icon name="flecha" className="i" /></Link>
              <a className="fp-btn" href={waLink(MSG)} target="_blank" rel="noopener"><Icon name="mensaje" className="i" />Solo masajes</a>
            </div>
          </div>
          <ul className="mlist">
            {MASSAGES.map((m) => (
              <li key={m.id}><span className="fp-feature__icon"><Icon name="spa" /></span><span><b>{m.name}</b><small>{m.minutes} min</small></span><strong>{money(m.price)}</strong></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--sunk" aria-labelledby="mas-gal">
        <div className="wrap">
          <div className="sec-head sec-head--c">
            <h2 className="h-sec" id="mas-gal">Así se vive un masaje en la finca</h2>
            <p className="lead">Fotos reales del área de masajes. Toca una foto para verla en grande.</p>
          </div>
          <Gallery photos={PHOTOS} />
          <p className="small" style={{ textAlign: 'center', marginTop: 24 }}>Servicio ofrecido por {MASSAGE_PARTNER} en Finca Paraíso · Reservas por WhatsApp {SITE.whatsappDisplay}</p>
        </div>
      </section>
    </>
  );
}
