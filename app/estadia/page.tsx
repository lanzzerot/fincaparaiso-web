import type { Metadata } from 'next';
import Image from 'next/image';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { PackList } from '@/components/PackList';
import { RULES, CANCEL_POLICY } from '@/lib/site';
import type { IconName } from '@/lib/icons';


export const metadata: Metadata = pageMeta({ title: 'Información para tu estadía', description: 'Horarios, reservas, reglas, cómo llegar, uso de cocina, mascotas, recomendaciones y qué traer al camping en Finca Paraíso, Bonao.', path: '/estadia' });

export default function EstadiaPage() {
  return (
    <>
      <BreadcrumbLd name={'Tu estadía'} path="/estadia" />

<section className="page-hero">
 <div className="wrap page-hero__in">
  <div>
   <p className="crumb"><Link href="/">Inicio</Link> / Tu estadía</p>
   <h1>Información importante para tu estadía</h1>
   <p className="lead">Esta guía te ayudará a orientarte y disfrutar al máximo de tu estadía en Finca Paraíso. Gracias por ser parte de este proyecto.</p>
  </div>
  <Image src="/img/cafe-fogata.jpg" alt="Dos tazas de café frente al área de fogata y la presa" width={960} height={1280} style={{objectPosition:'50% 62%'}} sizes="(max-width: 820px) 100vw, 50vw" priority />
 </div>
</section>
<section className="band">
 <div className="wrap guide">
  <article className="gcard gcard--wide">
   <h2 className="fp-brush fp-brush--sm">Horarios</h2>
   <p><strong>Solo bajo reserva previa.</strong> De viernes a domingo y lunes feriados. <strong>Grupos de más de 5 personas:</strong> abrimos las noches y los días que quieran.</p>
   <div className="kv">
    <div><b>3:00 p.m.</b><span>Check in y check out: 24 horas para disfrutar del Paraíso</span></div>
    <div><b>9:00 a.m. – 5:00 p.m.</b><span>Pasadía</span></div>
    <div><b>RD$300 p/p</b><span>Early check in</span></div>
   </div>
  </article>
  <article className="gcard">
   <h2 className="fp-brush fp-brush--sm">Reserva</h2>
   <ul>
    <li>Reserva de 5 a 3 días antes, a más tardar los jueves, excepto que confirmes el pago inmediato si es el mismo día.</li>
    <li>Pagos vía transferencia a nuestras cuentas a nombre de Indy Pou.</li>
    <li>Válido por 3 meses.</li>
   </ul>
   <div className="fp-note fp-note--alert"><Icon name="alerta" /><p>El pago no aplica devolución. Cambio de fecha avisando con 3 días o más de antelación. <a href="#cancelacion">Ver política de cancelación</a>.</p></div>
  </article>
  <article className="gcard">
   <h2 className="fp-brush fp-brush--sm">Acceso</h2>
   <p>Enviamos la ubicación después de confirmado el pago. Tenemos 2.5 km de camino no asfaltado.</p>
   <ul><li>Acceden todo tipo de vehículos; recomendable alto.</li><li>Si hay mucha lluvia, solo 4×4.</li></ul>
  </article>
  <article className="gcard">
   <h2 className="fp-brush fp-brush--sm">Uso de cocina</h2>
   <p>En el precio del camping se incluye el uso de la cocina a leña, el BBQ y el horno de pizza y sus utensilios, los cuales debes fregar al terminar de usarlos.</p>
  </article>
  <article className="gcard">
   <h2 className="fp-brush fp-brush--sm">Pet friendly</h2>
   <p>Aceptamos máximo 2 mascotas por grupo de 8 personas.</p>
   <ul><li>Debe ser pequeña.</li><li>Debe estar en un lugar donde no irrumpa en el espacio de otro huésped.</li><li>Recoger heces fecales.</li><li>En la noche, amarrada, y velar por los ladridos.</li></ul>
  </article>
  <article className="gcard gcard--wide" id="reglas">
   <h2 className="fp-brush fp-brush--sm">Reglas</h2>
   <ol className="rules">
    {RULES.map(([ic, txt], i) => (
     <li key={i}><span className="rules__n">{i + 1}</span><span className="fp-feature__icon"><Icon name={ic as IconName} /></span><p>{txt}</p></li>
    ))}
   </ol>
   <p className="rules__end">Gracias por cuidar este paraíso natural y hacer de tu visita una experiencia inolvidable.<small>Disfruta, respeta y conserva.</small></p>
  </article>
  <article className="gcard gcard--wide" id="cancelacion">
   <h2 className="fp-brush fp-brush--sm">Política de cancelación y cambio de fecha</h2>
   <div className="cpol">
    {CANCEL_POLICY.map(([t, d]) => (
     <div key={t}><h3>{t}</h3><p>{d}</p></div>
    ))}
   </div>
  </article>
  <article className="gcard gcard--wide">
   <h2 className="fp-brush fp-brush--sm">Recomendaciones</h2>
   <ol>
    <li>Disposición de conocer otras personas: el área se comparte con otros huéspedes.</li>
    <li>Nuestras instalaciones no cuentan con energía eléctrica: lleva cargador portátil, foco y abanico portátil en temporada de calor.</li>
    <li>Repelente, protector solar y ropa manga larga para evitar marcas de picaduras de mayes y mosquitos.</li>
    <li>Por la cercanía con la presa aparecen ranas; si eres fóbico, no recomendamos reservar.</li>
    <li>Precaución con el uso de alcohol, por tu seguridad e integridad personal.</li>
   </ol>
  </article>
  <article className="gcard gcard--wide">
   <PackList />
  </article>
 </div>
</section>

    </>
  );
}
