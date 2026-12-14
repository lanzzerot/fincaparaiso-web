import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';

export const metadata: Metadata = { title: 'Actividades', description: 'Kayak, pesca, fogata, baño en la presa, hamacas y dominó incluidos; caballo, bote de remo, paddle y masaje con costo extra.' };

export default function ActividadesPage() {
  return (
    <>

<section className="page-hero">
 <div className="wrap page-hero__in">
  <div>
   <p className="crumb"><Link href="/">Inicio</Link> / Actividades</p>
   <h1>Actividades que puedes hacer con nosotros</h1>
   <p className="lead">Todos los fines de semana, de viernes a domingo. Desconecta, respira y vive el paraíso.</p>
  </div>
  <img src="/img/act-kayak.jpg" alt="Kayaks en la presa" />
 </div>
</section>
<section className="band">
 <div className="wrap">
  <div className="sec-head"><span><span className="fp-badge fp-badge--forest">Incluidas en el precio</span></span><h2 className="h-sec">Para todo el que se hospeda</h2></div>
  <ul className="acts">
   <li><img src="/img/act-kayak.jpg" alt="Kayaks en la presa" /><div className="b"><span><Icon name="kayak" /></span>Paseo en kayak</div></li>
   <li><img src="/img/act-pesca.jpg" alt="Pesca desde la orilla" /><div className="b"><span><Icon name="pesca" /></span>Derecho a pesca</div></li>
   <li><img src="/img/act-fogata.jpg" alt="Fogata nocturna" /><div className="b"><span><Icon name="fogata" /></span>Fogata</div></li>
   <li><img src="/img/act-bano.jpg" alt="Personas bañándose en la presa" /><div className="b"><span><Icon name="nadar" /></span>Baño en la presa</div></li>
   <li><img src="/img/act-hamacas.jpg" alt="Hamaca entre árboles" /><div className="b"><span><Icon name="hamaca" /></span>Hamacas y columpios</div></li>
   <li><img src="/img/act-domino.jpg" alt="Mesa de dominó" /><div className="b"><span><Icon name="domino" /></span>Juegos de mesa y dominó</div></li>
  </ul>
 </div>
</section>
<section className="band band--sunk">
 <div className="wrap">
  <div className="sec-head"><span><span className="fp-badge fp-badge--sun">Con costo extra</span></span><h2 className="h-sec">Para completar el plan</h2><p className="lead">Se reservan aparte; pregunta disponibilidad y precio al cotizar.</p></div>
  <ul className="acts">
   <li><img src="/img/act-caballo.jpg" alt="Paseo a caballo" /><div className="b"><span><Icon name="herradura" /></span><div>Paseo en caballo<small>Precio a consultar</small></div></div></li>
   <li><img src="/img/act-bote.jpg" alt="Bote de remo en la orilla" /><div className="b"><span><Icon name="bote" /></span><div>Paseo en bote de remo<small>Precio a consultar</small></div></div></li>
   <li><img src="/img/act-paddle.jpg" alt="Paddle board en la presa" /><div className="b"><span><Icon name="remo" /></span><div>Uso de paddle<small>Precio a consultar</small></div></div></li>
   <li><img src="/img/act-masaje.jpg" alt="Camilla de masaje al aire libre" /><div className="b"><span><Icon name="spa" /></span><div>Masaje<small>Precio a consultar</small></div></div></li>
  </ul>
 </div>
</section>

    </>
  );
}
