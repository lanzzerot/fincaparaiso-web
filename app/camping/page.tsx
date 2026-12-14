import type { Metadata } from 'next';
import Image from 'next/image';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';


export const metadata: Metadata = pageMeta({ title: 'Camping en la Presa Rincón, Bonao', description: 'Camping Libre y Sencillo en la Presa Rincón, Bonao: desde RD$1,000 por adulto. Kayak, pesca, baño en la presa, cocina a leña y fogata. Capacidad 80 personas.', path: '/camping' });

export default function CampingPage() {
  return (
    <>
      <BreadcrumbLd name={'Camping'} path="/camping" />

<section className="page-hero">
 <div className="wrap page-hero__in">
  <div>
   <p className="crumb"><Link href="/">Inicio</Link> / Camping</p>
   <p className="fp-eyebrow">Etapa 1 · Camping</p>
   <h1>Camping en la Presa Rincón, Bonao</h1>
   <p className="lead">Acampa a la orilla de la presa con acceso a todas las instalaciones: baños, duchas, cocina a leña, BBQ, horno de pizza y parqueo.</p>
   <div className="chips"><span className="fp-badge"><Icon name="usuarios" />Capacidad: 80 personas</span><span className="fp-badge"><Icon name="reloj" />Check in y check out 3:00 p.m.</span></div>
  </div>
  <Image src="/img/camping-colores.jpg" alt="Casas de campaña de colores en la grama frente a la presa" width={960} height={1280} style={{objectPosition:'50% 72%'}} sizes="(max-width: 820px) 100vw, 50vw" priority />
 </div>
</section>
<section className="band">
 <div className="wrap">
  <div className="sec-head sec-head--c"><h2 className="h-sec">Dos planes, el mismo paraíso</h2><p className="lead">Precios por persona. Los niños pagan tarifa de niño.</p></div>
  <div className="plans">
   <article className="fp-plan">
    <div className="fp-plan__body">
     <p className="fp-eyebrow">Plan</p><h3 className="fp-plan__name">Libre</h3>
     <p className="fp-plan__desc">Incluye derecho a camping. Debes traer tu casa de acampar.</p>
     <table className="ptable"><thead><tr><th>Estadía</th><th className="m">Adulto</th><th className="m">Niño</th></tr></thead>
      <tbody><tr><td>1 noche</td><td className="m">RD$1,000</td><td className="m">RD$750</td></tr><tr><td>2 noches</td><td className="m">RD$1,500</td><td className="m">RD$1,125</td></tr></tbody></table>
     <div className="fp-plan__cta"><Link className="fp-btn fp-btn--block" href="/reservar?plan=camping-libre">Cotizar Camping Libre</Link></div>
    </div>
   </article>
   <article className="fp-plan fp-plan--featured">
    <span className="fp-plan__ribbon fp-badge fp-badge--sun">Todo listo</span>
    <div className="fp-plan__body">
     <p className="fp-eyebrow">Plan</p><h3 className="fp-plan__name">Sencillo</h3>
     <p className="fp-plan__desc">Incluye uso de casa de campaña y colchón inflable. Solo llegas.</p>
     <table className="ptable"><thead><tr><th>Estadía</th><th className="m">Adulto</th><th className="m">Niño</th></tr></thead>
      <tbody><tr><td>1 noche</td><td className="m">RD$2,000</td><td className="m">RD$1,500</td></tr><tr><td>2 noches</td><td className="m">RD$3,500</td><td className="m">RD$2,625</td></tr></tbody></table>
     <div className="fp-plan__cta"><Link className="fp-btn fp-btn--sun fp-btn--block" href="/reservar?plan=camping-sencillo">Cotizar Camping Sencillo</Link></div>
    </div>
   </article>
  </div>
 </div>
</section>
<section className="band band--sunk">
 <div className="wrap twocol">
  <div className="sec-head" style={{margin:'0'}}>
   <h2 className="fp-brush fp-brush--sm">Todas las opciones incluyen</h2>
   <ul className="fp-features" style={{marginTop:'20px'}}>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="kayak" /></span>Paseo en kayak</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="nadar" /></span>Baño en la presa</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="pesca" /></span>Derecho a pesca</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="cafe" /></span>Agua y café</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="olla" /></span>Utensilios de cocina</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="parrilla" /></span>BBQ y horno de pizza</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="fogata" /></span>Fogata y hamacas</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="domino" /></span>Dominó y parchés</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="ducha" /></span>Baños, duchas, cocina a leña y parqueos</li>
   </ul>
  </div>
  <div style={{display:'grid',gap:'14px',alignContent:'start'}}>
   <div className="fp-note"><Icon name="olla" /><p><strong>Uso de cocina:</strong> el precio incluye la cocina a leña, el BBQ, el horno de pizza y sus utensilios, que debes fregar al terminar de usarlos.</p></div>
   <div className="fp-note"><Icon name="reloj" /><p><strong>Early check in:</strong> RD$300 por persona si quieres llegar antes de las 3:00 p.m.</p></div>
   <div className="fp-note"><Icon name="usuarios" /><p>El área de camping es compartida con otros huéspedes: ven con disposición de conocer gente.</p></div>
   <div className="fp-note"><Icon name="cama" /><p>¿Prefieres cama y baño privado? Mira el <Link href="/glamping">glamping</Link>.</p></div>
  </div>
 </div>
</section>

    </>
  );
}
