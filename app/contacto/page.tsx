import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { SITE, waLink } from '@/lib/site';

export const metadata: Metadata = { title: 'Contacto', description: 'Reserva por WhatsApp al 809-940-4545. Finca Paraíso está en Jayaco, Bonao, República Dominicana.' };

const HELLO = 'Hola Finca Paraíso, quiero información para reservar.';

export default function ContactoPage() {
  return (
    <>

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
  <img src="/img/lago-presa.jpg" alt="La presa entre montañas en Jayaco" />
 </div>
</section>

    </>
  );
}
