import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Suspense } from 'react';
import { Quote } from '@/components/Quote';


export const metadata: Metadata = pageMeta({ title: 'Cotiza tu reserva', description: 'Cotiza camping, glamping o pasadía en Finca Paraíso y envía tu reserva por WhatsApp al 809-940-4545. Total al instante.', path: '/reservar' });

export default function ReservarPage() {
  return (
    <section className="band" style={{ paddingTop: 'clamp(32px,5vw,56px)' }}>
      <BreadcrumbLd name={'Reservar'} path="/reservar" />
      <div className="wrap">
        <div className="sec-head">
          <p className="crumb crumb--dk"><Link href="/">Inicio</Link> / Reservar</p>
          <h1 className="h-display">Cotiza tu reserva</h1>
          <p className="lead">Arma tu plan y te calculamos el total con los precios vigentes. Al final, envíanos la cotización por WhatsApp para confirmar disponibilidad y datos de pago.</p>
        </div>
        <Suspense fallback={null}><Quote /></Suspense>
      </div>
    </section>
  );
}
