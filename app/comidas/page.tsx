import type { Metadata } from 'next';
import Image from 'next/image';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';


export const metadata: Metadata = pageMeta({ title: 'Combo de 3 comidas a leña', description: 'Comida a leña tipo buffet en Finca Paraíso: cena, desayuno y almuerzo por RD$1,700 por persona, para grupos de 10 o más.', path: '/comidas' });

export default function ComidasPage() {
  return (
    <>
      <BreadcrumbLd name={'Comidas'} path="/comidas" />

<section className="page-hero">
 <div className="wrap page-hero__in">
  <div>
   <p className="crumb"><Link href="/">Inicio</Link> / Comidas</p>
   <p className="fp-eyebrow">Combo de las 3 comidas</p>
   <h1>Comida a leña tipo buffet</h1>
   <p className="lead">Comida a leña servida tipo buffet: cena del primer día, desayuno y almuerzo del segundo día.</p>
   <div className="chips"><span className="fp-badge fp-badge--sun">RD$1,700 por persona</span><span className="fp-badge"><Icon name="usuarios" />Mínimo grupos de 10</span></div>
  </div>
  <Image src="/img/cocina-lena.jpg" alt="Cocinando a leña en la cocina de la finca" width={900} height={1600} style={{objectPosition:'50% 55%'}} sizes="(max-width: 820px) 100vw, 50vw" priority />
 </div>
</section>
<section className="band">
 <div className="wrap menu">
  <article className="dish"><Image src="/img/cena-viveres.jpg" alt="Víveres con cebolla, salami, queso frito y huevo: los 3 golpes" width={1600} height={1067} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><h3 className="fp-brush fp-brush--sm">Cena</h3><p>Víveres y los 3 golpes.</p><p className="small" style={{marginTop:'8px'}}>Primer día</p></div></article>
  <article className="dish"><Image src="/img/desayuno-sandwich.jpg" alt="Sándwich de jamón y queso tostado" width={1600} height={1067} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><h3 className="fp-brush fp-brush--sm">Desayuno</h3><p>Sándwich de jamón y queso.</p><p className="small" style={{marginTop:'8px'}}>Segundo día</p></div></article>
  <article className="dish"><Image src="/img/almuerzo-pescado.jpg" alt="Moro de habichuela negra, pescado frito y ensalada" width={1600} height={1600} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><h3 className="fp-brush fp-brush--sm">Almuerzo</h3><ol><li>Moro de habichuela negra, pescado frito y ensalada verde</li><li>Arroz, habichuela, pollo guisado y ensalada</li></ol><p className="small" style={{marginTop:'8px'}}>Segundo día · elige una opción para el grupo</p></div></article>
 </div>
</section>
<section className="band band--sunk">
 <div className="wrap">
  <div className="sec-head"><h2 className="h-sec">Con costo adicional</h2><p className="lead">Pídelos al reservar; el precio se confirma por WhatsApp.</p></div>
  <ul className="extras"><li>Chocolate</li><li>Jugos</li><li>Frutas</li><li>Aguacate</li><li>Frito verde</li></ul>
  <div className="fp-note" style={{marginTop:'28px'}}><Icon name="sol" /><p>¿Vienes de pasadía? Cocinamos para grupos de 15 personas o más; escríbenos para armar el menú.</p></div>
  <div style={{marginTop:'28px'}}><Link className="fp-btn fp-btn--sun" href="/reservar?plan=comidas">Agregar comidas a mi cotización</Link></div>
 </div>
</section>

    </>
  );
}
