import type { Metadata } from 'next';
import Link from 'next/link';
import { Gallery } from '@/components/Gallery';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { Icon } from '@/components/Icon';
import { GALLERY } from '@/lib/gallery';
import { pageMeta, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Galería de fotos',
  description: 'Fotos reales de Finca Paraíso en Jayaco, Bonao: la presa, el área de camping, los ranchos de glamping, kayak, pesca y amaneceres junto al agua.',
  path: '/galeria',
});

export default function GaleriaPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Galería de Finca Paraíso',
    url: `${SITE_URL}/galeria`,
    image: GALLERY.map((p) => ({ '@type': 'ImageObject', contentUrl: SITE_URL + p.src, caption: p.alt, width: p.w, height: p.h })),
  };
  return (
    <section className="band" style={{ paddingTop: 'clamp(32px,5vw,56px)' }}>
      <BreadcrumbLd name="Galería" path="/galeria" />
      <JsonLd data={ld} />
      <div className="wrap">
        <div className="sec-head sec-head--c">
          <p className="crumb crumb--dk"><Link href="/">Inicio</Link> / Galería</p>
          <h1 className="h-display">Galería de Finca Paraíso</h1>
          <p className="lead">Así se ve la finca: la presa, el camping, los ranchos de glamping y las mañanas con café. Toca una foto para verla en grande.</p>
          <div className="fp-divider" role="presentation"><Icon name="hoja" className="i" /></div>
        </div>
        <Gallery photos={GALLERY} />
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 36 }}>
          <Link className="fp-btn fp-btn--sun" href="/reservar">Cotiza tu reserva <Icon name="flecha" className="i" /></Link>
        </div>
      </div>
    </section>
  );
}
