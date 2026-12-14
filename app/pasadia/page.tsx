import type { Metadata } from 'next';
import Image from 'next/image';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';


export const metadata: Metadata = pageMeta({ title: 'Pasadía junto a la presa', description: 'Pasadía en Finca Paraíso de 9:00 a.m. a 5:00 p.m.: kayak, pesca, baño en la presa, hamacas y cocina. RD$800 adulto, RD$600 niño.', path: '/pasadia' });

export default function PasadiaPage() {
  return (
    <>
      <BreadcrumbLd name={'Pasadía'} path="/pasadia" />

<section className="page-hero">
 <div className="wrap page-hero__in">
  <div>
   <p className="crumb"><Link href="/">Inicio</Link> / Pasadía</p>
   <p className="fp-eyebrow">Etapa 1 · Pasadía</p>
   <h1>Pasadía en Bonao junto a la presa</h1>
   <p className="lead">Disfruta tu día: llega en la mañana, rema, pesca, báñate en la presa y descansa en una hamaca hasta la tarde.</p>
   <div className="chips"><span className="fp-badge"><Icon name="reloj" />9:00 a.m. a 5:00 p.m.</span><span className="fp-badge"><Icon name="calendario" />Viernes a domingo</span></div>
  </div>
  <Image src="/img/relax-presa.jpg" alt="Persona descansando en una silla frente a la presa y las montañas" width={960} height={1280} style={{objectPosition:'50% 55%'}} sizes="(max-width: 820px) 100vw, 50vw" priority />
 </div>
</section>
<section className="band">
 <div className="wrap pd">
  <div>
   <h2 className="fp-brush fp-brush--sm">Detalles de pasadía</h2>
   <ul className="fp-features" style={{marginTop:'24px'}}>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="kayak" /></span>Paseo en kayak</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="nadar" /></span>Baño en la presa</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="pesca" /></span>Derecho a pesca</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="ducha" /></span>Uso de baños y duchas</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="olla" /></span>Cocina y utensilios</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="parrilla" /></span>BBQ y horno de pizza</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="cafe" /></span>Agua y café</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="hamaca" /></span>Hamacas y columpios</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="auto" /></span>Parqueo privado</li>
    <li className="fp-feature"><span className="fp-feature__icon"><Icon name="domino" /></span>Dominó y parchés</li>
   </ul>
   <div className="fp-note" style={{marginTop:'28px'}}><Icon name="olla" /><p><strong>¿Quieres que cocinemos?</strong> Cocinamos para grupos de 15 personas o más. El menú y precio de la comida de pasadía se cotizan aparte por WhatsApp.</p></div>
  </div>
  <aside className="pd__card" aria-label="Precio de pasadía">
   <h3 className="fp-plan__name">Precio</h3>
   <div className="pd__row"><span>Adulto</span><strong>RD$800</strong></div>
   <div className="pd__row"><span>Niño</span><strong>RD$600</strong></div>
   <p className="small">Horario 9:00 a.m. a 5:00 p.m. Solo bajo reserva previa.</p>
   <Link className="fp-btn fp-btn--sun fp-btn--block" href="/reservar?plan=pasadia">Cotizar mi pasadía</Link>
  </aside>
 </div>
</section>

    </>
  );
}
