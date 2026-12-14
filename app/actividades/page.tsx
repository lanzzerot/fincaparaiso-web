import type { Metadata } from 'next';
import Image from 'next/image';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { MASSAGES, MASSAGE_MIN, MASSAGE_PARTNER, money } from '@/lib/site';


export const metadata: Metadata = pageMeta({ title: 'Actividades: kayak, pesca y fogata', description: 'Kayak, pesca, fogata, baño en la presa, hamacas y dominó incluidos. Bote de remo y caballo RD$250, paddle RD$400 y masajes con Nature Massage desde RD$400.', path: '/actividades' });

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
   <li><Image src="/img/pesca-montanas.jpg" alt="Pescando en la orilla de la Presa Rincón con las montañas de Bonao" width={1290} height={960} style={{objectPosition:'40% 50%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="pesca" /></span>Derecho a pesca</div></li>
   <li><Image src="/img/fogata-amigas.jpg" alt="Amigas asando malvaviscos en la fogata" width={1200} height={1600} style={{objectPosition:'40% 65%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="fogata" /></span>Fogata</div></li>
   <li><Image src="/img/bano-presa.jpg" alt="Baño en la presa con chaleco salvavidas" width={1200} height={1600} style={{objectPosition:'50% 40%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="nadar" /></span>Baño en la presa</div></li>
   <li><Image src="/img/camping-sendero.jpg" alt="Hamacas y casas de campaña bajo los árboles" width={960} height={1280} style={{objectPosition:'50% 65%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="hamaca" /></span>Hamacas y columpios</div></li>
   <li><Image src="/img/domino-mesa.jpg" alt="Mesa de dominó de Finca Paraíso con una limonada" width={1199} height={1312} style={{objectPosition:'50% 55%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="domino" /></span>Juegos de mesa y dominó</div></li>
  </ul>
 </div>
</section>
<section className="band band--sunk">
 <div className="wrap">
  <div className="sec-head"><span><span className="fp-badge fp-badge--sun">Con costo extra</span></span><h2 className="h-sec">Para completar el plan</h2><p className="lead">Agrégalas en el cotizador por persona. Grupos de 20 personas en adelante tienen 10% de descuento, y desde 30 personas, 10% más 2 staff gratis.</p></div>
  <ul className="acts">
   <li><Image src="/img/paseo-caballo.jpg" alt="Paseo a caballo por la finca" width={960} height={1280} style={{objectPosition:'50% 60%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="herradura" /></span><div>Paseo a caballo<small>RD$250 p/p · 20 min · 1 caballo</small></div></div></li>
   <li><Image src="/img/bote-remo-presa.jpg" alt="Paseo en bote de remo por la presa" width={1290} height={1287} style={{objectPosition:'60% 75%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="bote" /></span><div>Paseo en bote de remo<small>RD$250 p/p · 20 min · hasta 4 por bote</small></div></div></li>
   <li><Image src="/img/paddle-presa.jpg" alt="Paddle board en la presa" width={1290} height={1298} style={{objectPosition:'50% 55%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="remo" /></span><div>Paddle<small>RD$400 p/p · 40 min · 2 disponibles</small></div></div></li>
   <li><Image src="/img/masaje-carpa.jpg" alt="Masaje al aire libre en la finca" width={960} height={1280} style={{objectPosition:'50% 60%'}} sizes="(max-width: 820px) 100vw, 50vw" /><div className="b"><span><Icon name="spa" /></span><div>Masaje<small>Desde RD$400 · mín. 5 personas</small></div></div></li>
  </ul>
 </div>
</section>

<section className="band" id="masajes" aria-labelledby="masajes-t">
 <div className="wrap massage">
  <div className="sec-head" style={{margin:0}}>
   <p className="fp-eyebrow">Con {MASSAGE_PARTNER}</p>
   <h2 className="h-sec" id="masajes-t">Masajes para tu bienestar</h2>
   <p className="lead">Conecta, relájate, renueva: cuerpo, mente y naturaleza. Masajes al aire libre durante tu estadía o pasadía.</p>
   <div className="fp-note" style={{marginTop:8}}><Icon name="usuarios" /><p><strong>Mínimo {MASSAGE_MIN} personas</strong> por reserva de masajes. Agrégalos en el cotizador y te confirmamos el horario por WhatsApp.</p></div>
   <div><Link className="fp-btn fp-btn--sun" href="/masajes">Ver masajes <Icon name="flecha" className="i" /></Link></div>
  </div>
  <ul className="mlist">
   {MASSAGES.map((m) => (
    <li key={m.id}><span className="fp-feature__icon"><Icon name="spa" /></span><span><b>{m.name}</b><small>{m.minutes} min</small></span><strong>{money(m.price)}</strong></li>
   ))}
  </ul>
 </div>
</section>


    </>
  );
}