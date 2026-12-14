import Link from 'next/link';
import { SITE, waLink } from '@/lib/site';

export function Footer() {
  return (
    <footer className="foot">
      <svg className="foot__wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 C240 0 480 60 720 30 S1200 0 1440 30 V60 H0Z" fill="var(--forest-deep)" /><path d="M0 44 C240 24 480 64 720 44 S1200 24 1440 44" fill="none" stroke="var(--lake)" strokeWidth={3} opacity={0.7} /></svg>
      <div className="wrap foot__in">
        <div><img src="/img/logo-light.svg" alt="Finca Paraíso, proyecto ecológico" width={154} height={96} /><p className="slogan">La vida es mejor en la naturaleza</p></div>
        <div><h3>Experiencias</h3><ul><li><Link href="/camping">Camping</Link></li><li><Link href="/glamping">Glamping</Link></li><li><Link href="/pasadia">Pasadía</Link></li><li><Link href="/comidas">Comidas</Link></li><li><Link href="/actividades">Actividades</Link></li><li><Link href="/masajes">Masajes</Link></li><li><Link href="/bodas">Bodas y eventos</Link></li><li><Link href="/galeria">Galería</Link></li></ul></div>
        <div><h3>Tu visita</h3><ul><li><Link href="/estadia">Información de estadía</Link></li><li><Link href="/estadia#reglas">Reglas</Link></li><li><Link href="/preguntas">Preguntas frecuentes</Link></li><li><Link href="/reservar">Cotizar reserva</Link></li><li><Link href="/contacto">Contacto</Link></li><li><a href={waLink('Hola Finca Paraíso, quiero información para reservar.')} target="_blank" rel="noopener">WhatsApp {SITE.whatsappDisplay}</a></li></ul></div>
        <div><h3>Horario</h3><ul><li>Viernes a domingo</li><li>Lunes feriados</li><li>Check in y check out 3:00 p.m.</li><li>24 horas para disfrutar del Paraíso</li><li>Pasadía 9:00 a.m. – 5:00 p.m.</li></ul></div>
      </div>
      <div className="wrap foot__bar"><span>© {new Date().getFullYear()} Finca Paraíso · Proyecto ecológico · {SITE.location}</span><span>Paraíso a otro nivel</span></div>
    </footer>
  );
}
