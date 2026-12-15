import type { Metadata } from 'next';
import Image from 'next/image';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';


export const metadata: Metadata = pageMeta({ title: 'Glamping en la Presa Rincón, Bonao', description: 'Glamping La Casita (2 personas, RD$5,500) y La Mansión (4 personas, RD$10,000) en Bonao: cama, baño y ducha privados, fogata y kayak.', path: '/glamping' });

export default function GlampingPage() {
  return (
    <>
      <BreadcrumbLd name={'Glamping'} path="/glamping" />

<section className="page-hero">
 <div className="wrap page-hero__in">
  <div>
   <p className="crumb"><Link href="/">Inicio</Link> / Glamping</p>
   <p className="fp-eyebrow">Etapa 2 · Glamping</p>
   <h1>Glamping privado en la Presa Rincón, Bonao</h1>
   <p className="lead">Glamping de techo de cana en un área exclusiva y privada, con cama de verdad, baño y ducha propios. Camping con comodidad.</p>
   <div className="chips"><span className="fp-badge"><Icon name="usuarios" />Área verde: hasta 25 personas</span><span className="fp-badge"><Icon name="usuarios" />Los 2 glampings: hasta 6 personas</span><span className="fp-badge fp-badge--forest">Área exclusiva y privada</span></div>
  </div>
  <Image src="/img/glamping-principal.jpg" alt="Glamping bajo techo de cana con dos camas, sillas rojas y hamaca entre los árboles" width={896} height={1195} style={{objectPosition:'50% 68%'}} sizes="(max-width: 820px) 100vw, 50vw" priority />
 </div>
</section>
<section className="band">
 <div className="wrap">
  <div className="sec-head sec-head--c"><h2 className="h-sec">Escoge tu glamping</h2><p className="lead">Precio por glamping, no por persona. Tenemos dos: La Casita (hasta 2) y La Mansión (hasta 4); para 6 personas, reserva los dos.</p></div>
  <div className="plans">
   <article className="fp-plan">
    <div className="fp-plan__media"><Image src="/img/glamping-la-casita.jpg" alt="Glamping La Casita con casa de campaña y dos sillas rojas" width={720} height={1280} style={{objectPosition:'50% 72%'}} sizes="(max-width: 820px) 100vw, 50vw" /></div>
    <div className="fp-plan__body">
     <p className="fp-eyebrow">Glamping para 2</p><h3 className="fp-plan__name">La Casita</h3>
     <ul className="fp-plan__prices"><li><span>1 noche</span><strong>RD$5,500</strong></li><li><span>2 noches</span><strong>RD$10,500</strong></li></ul>
     <div className="fp-plan__meta"><span className="fp-badge"><Icon name="usuarios" />Capacidad para 2 personas</span></div>
     <div className="fp-plan__cta"><Link className="fp-btn fp-btn--block" href="/reservar?plan=glamping-casita">Cotizar La Casita</Link></div>
    </div>
   </article>
   <article className="fp-plan fp-plan--featured">
    <span className="fp-plan__ribbon fp-badge fp-badge--sun">Para familias</span>
    <div className="fp-plan__media"><Image src="/img/glamping-la-mansion.jpg" alt="Glamping La Mansión con dos camas dentro de la casa de campaña, sillas y hamaca" width={896} height={1195} style={{objectPosition:'50% 72%'}} sizes="(max-width: 820px) 100vw, 50vw" /></div>
    <div className="fp-plan__body">
     <p className="fp-eyebrow">Glamping para 4</p><h3 className="fp-plan__name">La Mansión</h3>
     <ul className="fp-plan__prices"><li><span>1 noche</span><strong>RD$10,000</strong></li><li><span>2 noches</span><strong>RD$17,000</strong></li></ul>
     <div className="fp-plan__meta"><span className="fp-badge"><Icon name="usuarios" />Capacidad para 4 personas</span></div>
     <div className="fp-plan__cta"><Link className="fp-btn fp-btn--sun fp-btn--block" href="/reservar?plan=glamping-mansion">Cotizar La Mansión</Link></div>
    </div>
   </article>
  </div>
 </div>
</section>
<section className="band band--sunk">
 <div className="wrap">
  <div className="sec-head sec-head--c"><h2 className="fp-brush">Incluye</h2></div>
  <ul className="inc inc--4">
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="cama" /></span>Cama con sábana y toallas</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="fogata" /></span>Fogata</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="kayak" /></span>Paseo en kayak</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="pesca" /></span>Derecho a pesca</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="olla" /></span>Cocina a gas y sus utensilios</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="ducha" /></span>Baño y ducha en área privada</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="auto" /></span>Parqueo privado</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="hoja" /></span>Acceso a todas las instalaciones</li>
  </ul>
  <p className="small" style={{textAlign:'center',marginTop:'28px'}}>Check in y check out a las 3:00 p.m.: 24 horas para disfrutar del Paraíso · Early check in RD$300 por persona.</p>
 </div>
</section>

    </>
  );
}
