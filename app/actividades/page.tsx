import type { Metadata } from 'next';
import Image from 'next/image';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';


export const metadata: Metadata = pageMeta({ title: 'Actividades: kayak, pesca y fogata', description: 'Kayak, pesca, fogata, baño en la presa, hamacas y dominó incluidos. Paseo a caballo, bote de remo, paddle y masaje con costo extra.', path: '/actividades' });

export default function ActividadesPage() {
  return (
    <>
      <BreadcrumbLd name={'Actividades'} path="/actividades" />

<section className="page-hero">
 <div className="wrap page-hero__in">
  <div>
   <p className="crumb"><Link href="/">Inicio</Link> / Actividades</p>
   <p className="fp-eyebrow">Actividades</p>
   <h1>Kayak, pesca y fogata: actividades en la finca</h1>
   <p className="lead">Todos los fines de semana, de viernes a domingo. Desconecta, respira y vive el paraíso.</p>
  </div>
  <Image src="/img/kayak-presa.jpg" alt="Dos personas remando en kayak en la presa" width={960} height={1280} style={{objectPosition:'50% 60%'}} sizes="(max-width: 820px) 100vw, 50vw" priority />
 </div>
</section>
<section className="band">
 <div className="wrap">
  <div className="sec-head"><span><span className="fp-badge fp-badge--forest">Incluidas en el precio</span></span><h2 className="h-sec">Para todo el que se hospeda</h2></div>
  <ul className="acts">
   <li><Image src="/img/kayak-presa.jpg" alt="Dos personas remando en kayak en la presa" width={960} height={1280} style={{objectPosition:'50% 60%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="kayak" /></span>Paseo en kayak</div></li>
   <li><Image src="/img/pesca-presa.jpg" alt="Persona pescando desde la orilla de la presa" width={828} height={1464} style={{objectPosition:'50% 55%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="pesca" /></span>Derecho a pesca</div></li>
   <li><Image src="/img/act-fogata.jpg" alt="Fogata nocturna" width={126} height={212} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="fogata" /></span>Fogata</div></li>
   <li><Image src="/img/act-bano.jpg" alt="Personas bañándose en la presa" width={130} height={212} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="nadar" /></span>Baño en la presa</div></li>
   <li><Image src="/img/camping-sendero.jpg" alt="Hamacas y casas de campaña bajo los árboles" width={960} height={1280} style={{objectPosition:'50% 65%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="hamaca" /></span>Hamacas y columpios</div></li>
   <li><Image src="/img/act-domino.jpg" alt="Mesa de dominó" width={138} height={212} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="domino" /></span>Juegos de mesa y dominó</div></li>
  </ul>
 </div>
</section>
<section className="band band--sunk">
 <div className="wrap">
  <div className="sec-head"><span><span className="fp-badge fp-badge--sun">Con costo extra</span></span><h2 className="h-sec">Para completar el plan</h2><p className="lead">Se reservan aparte; pregunta disponibilidad y precio al cotizar.</p></div>
  <ul className="acts">
   <li><Image src="/img/act-caballo.jpg" alt="Paseo a caballo" width={218} height={156} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="herradura" /></span><div>Paseo en caballo<small>Precio a consultar</small></div></div></li>
   <li><Image src="/img/act-bote.jpg" alt="Bote de remo en la orilla" width={220} height={156} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="bote" /></span><div>Paseo en bote de remo<small>Precio a consultar</small></div></div></li>
   <li><Image src="/img/act-paddle.jpg" alt="Paddle board en la presa" width={216} height={156} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="remo" /></span><div>Uso de paddle<small>Precio a consultar</small></div></div></li>
   <li><Image src="/img/act-masaje.jpg" alt="Camilla de masaje al aire libre" width={226} height={156} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="spa" /></span><div>Masaje<small>Precio a consultar</small></div></div></li>
  </ul>
 </div>
</section>

    </>
  );
}
