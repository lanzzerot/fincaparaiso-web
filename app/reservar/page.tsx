import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { Quote } from '@/components/Quote';

export const metadata: Metadata = { title: 'Cotiza tu reserva', description: 'Cotizador de Finca Paraíso: elige camping, glamping o pasadía, noches y personas, y envía tu cotización por WhatsApp al 809-940-4545.' };

export default function ReservarPage() {
  return (
    <section className="band" style={{ paddingTop: 'clamp(32px,5vw,56px)' }}>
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
