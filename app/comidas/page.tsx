import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';

export const metadata: Metadata = { title: 'Comidas', description: 'Combo de las 3 comidas a leña tipo buffet: RD$1,700 por persona, mínimo grupos de 10.' };

export default function ComidasPage() {
  return (
    <>

<section className="page-hero">
 <div className="wrap page-hero__in">
  <div>
   <p className="crumb"><Link href="/">Inicio</Link> / Comidas</p>
   <h1>Combo de las 3 comidas</h1>
   <p className="lead">Comida a leña servida tipo buffet: cena del primer día, desayuno y almuerzo del segundo día.</p>
   <div className="chips"><span className="fp-badge fp-badge--sun">RD$1,700 por persona</span><span className="fp-badge"><Icon name="usuarios" />Mínimo grupos de 10</span></div>
  </div>
  <img src="/img/comida-almuerzo.jpg" alt="Moro de habichuela, pescado frito y ensalada verde" />
 </div>
</section>
<section className="band">
 <div className="wrap menu">
  <article className="dish"><img src="/img/comida-cena.jpg" alt="Víveres con salami, queso y huevos" /><div className="b"><h3 className="fp-brush fp-brush--sm">Cena</h3><p>Víveres y los 3 golpes.</p><p className="small" style={{marginTop:'8px'}}>Primer día</p></div></article>
  <article className="dish"><img src="/img/comida-desayuno.jpg" alt="Sándwiches de jamón y queso" /><div className="b"><h3 className="fp-brush fp-brush--sm">Desayuno</h3><p>Sándwich de jamón y queso.</p><p className="small" style={{marginTop:'8px'}}>Segundo día</p></div></article>
  <article className="dish"><img src="/img/comida-almuerzo.jpg" alt="Moro, pescado frito y ensalada" /><div className="b"><h3 className="fp-brush fp-brush--sm">Almuerzo</h3><ol><li>Moro de habichuela negra, pescado frito y ensalada verde</li><li>Arroz, habichuela, pollo guisado y ensalada</li></ol><p className="small" style={{marginTop:'8px'}}>Segundo día · elige una opción para el grupo</p></div></article>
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
