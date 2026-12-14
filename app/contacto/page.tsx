import type { Metadata } from 'next';
import Image from 'next/image';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { SITE, waLink } from '@/lib/site';


const HELLO = 'Hola Finca Paraíso, quiero información para reservar.';

export const metadata: Metadata = pageMeta({ title: 'Contacto y ubicación', description: 'Reserva en Finca Paraíso por WhatsApp al 809-940-4545. Estamos en la Presa Rincón, Jayaco, Bonao, República Dominicana.', path: '/contacto' });

export default function ContactoPage() {
  return (
    <>
      <BreadcrumbLd name={'Contacto'} path="/contacto" />

<section className="band" style={{paddingTop:'clamp(32px,5vw,56px)'}}>
 <div className="wrap ct">
  <div>
   <p className="crumb crumb--dk"><Link href="/">Inicio</Link> / Contacto</p>
   <h1 className="h-display" style={{marginTop:'10px'}}>Ven a conocer Finca Paraíso</h1>
   <p className="lead" style={{marginTop:'14px'}}>Reserva tu experiencia y vive la naturaleza. Respondemos por WhatsApp.</p>
   <ul>
    <li><span className="fp-feature__icon"><Icon name="ubicacion" /></span><span><b>Ubicación</b>Jayaco, Bonao, República Dominicana. La ubicación exacta se envía al confirmar el pago.</span></li>
    <li><span className="fp-feature__icon"><Icon name="calendario" /></span><span><b>Días</b>Viernes a domingo y lunes feriados, solo bajo reserva previa.</span></li>
    <li><span className="fp-feature__icon"><Icon name="mensaje" /></span><span><b>WhatsApp</b><a href={waLink(HELLO)} target="_blank" rel="noopener">{SITE.whatsappDisplay}</a></span></li>
    {SITE.instagram && <li><span className="fp-feature__icon"><Icon name="camara" /></span><span><b>Instagram</b><a href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noopener">@{SITE.instagram}</a></span></li>}
   </ul>
   <div style={{display:'flex',flexWrap:'wrap',gap:'12px',marginTop:'28px'}}>
    <a className="fp-btn fp-btn--sun" href={waLink(HELLO)} target="_blank" rel="noopener"><Icon name="mensaje" className="i" />Escribir por WhatsApp</a>
    <a className="fp-btn" href={SITE.mapsUrl} target="_blank" rel="noopener"><Icon name="ubicacion" className="i" />Ver Jayaco en el mapa</a>
   </div>
  </div>
  <Image src="/img/presa-amanecer.jpg" alt="Amanecer en la presa de Jayaco con botes en la orilla" width={960} height={1280} style={{objectPosition:'50% 55%'}} sizes="(max-width: 820px) 100vw, 50vw" priority />
 </div>
</section>

    </>
  );
}
