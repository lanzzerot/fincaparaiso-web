import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { Gallery } from '@/components/Gallery';
import { GALLERY, WEDDINGS } from '@/lib/gallery';

export default function HomePage() {
  return (
    <>

<section className="hero">
 <div className="wrap hero__in">
  <div>
   <p className="hello">¡Bienvenidos!</p>
   <h1>Camping, glamping y pasadías en la Presa Rincón, Bonao</h1>
   <p className="lead">Aquí comienza una experiencia en contacto con la naturaleza: kayak, pesca, fogata, cocina a leña y noches bajo las estrellas a orillas de la Presa Rincón, en Jayaco, Bonao.</p>
   <div className="hero__cta">
    <Link className="fp-btn fp-btn--sun" href="/reservar"><Icon name="calendario" className="i" />Cotiza tu reserva</Link>
    <Link className="fp-btn" href="/camping">Ver planes y precios</Link>
   </div>
   <ul className="hero__facts">
    <li><Icon name="calendario" className="i" />Viernes a domingo y lunes feriados</li>
    <li><Icon name="usuarios" className="i" />Grupos de 6 o más: reserven los días y noches que quieran</li>
    <li><Icon name="ubicacion" className="i" />Presa Rincón, Bonao</li>
    <li><Icon name="hoja" className="i" />Proyecto ecológico</li>
   </ul>
  </div>
  <div className="hero__pic">
   <Image src="/img/hero-presa-rincon.jpg" alt="Casas de campaña bajo los árboles frente a la Presa Rincón y las montañas de Bonao" width={1200} height={1600} style={{objectPosition:'50% 66%'}} sizes="(max-width: 820px) 100vw, 50vw" priority />
   <p className="hero__stamp">Paraíso a otro nivel<small>Presa Rincón, Bonao · Pasadía RD$800</small></p>
  </div>
 </div>
 <svg className="hero__land" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 70 C160 30 260 90 420 62 S700 20 860 58 1160 96 1440 48 V130 H0Z" fill="var(--leaf)" opacity=".35"/>
  <path d="M0 96 C220 70 380 118 620 92 S1020 60 1200 88 1360 100 1440 84 V130 H0Z" fill="var(--lake)" opacity=".55"/>
  <path d="M0 112 C240 96 460 128 720 110 S1180 96 1440 108 V130 H0Z" fill="var(--paper)"/>
 </svg>
</section>

<section className="band">
 <div className="wrap">
  <div className="sec-head sec-head--c">
   <p className="fp-eyebrow">Tres formas de vivir la finca</p>
   <h2 className="h-sec">Elige cómo quieres quedarte</h2>
   <div className="fp-divider" role="presentation"><Icon name="hoja" className="i" /></div>
  </div>
  <div className="exp">
   <Link href="/camping"><span className="m"><Image src="/img/hero-presa-rincon.jpg" alt="Casas de campaña bajo los árboles frente a la Presa Rincón y las montañas de Bonao" fill style={{objectPosition:'50% 62%'}} sizes="(max-width: 520px) 100vw, (max-width: 900px) 45vw, 33vw" /></span><div className="b"><p className="fp-eyebrow">Etapa 1 · hasta 80 personas</p><h3>Camping</h3><p>Trae tu casa de acampar o te la tenemos lista con colchón inflable. Acceso a todo: kayak, baño en la presa, cocina a leña.</p><p className="p">desde <strong>RD$1,000</strong> por adulto</p><span className="go">Ver planes <Icon name="flecha" className="i" /></span></div></Link>
   <Link href="/glamping"><span className="m"><Image src="/img/glamping-principal.jpg" alt="Glamping bajo techo de cana con dos camas, sillas rojas y hamaca entre los árboles" fill style={{objectPosition:'50% 70%'}} sizes="(max-width: 520px) 100vw, (max-width: 900px) 45vw, 33vw" /></span><div className="b"><p className="fp-eyebrow">Etapa 2 · área exclusiva</p><h3>Glamping</h3><p>Glamping privado con cama, sábanas y toallas, baño y ducha propios, cocina a gas y fogata.</p><p className="p">desde <strong>RD$5,500</strong> la noche</p><span className="go">Ver glamping <Icon name="flecha" className="i" /></span></div></Link>
   <Link href="/pasadia"><span className="m"><Image src="/img/camping-orilla.jpg" alt="Familia disfrutando un día en la orilla de la Presa Rincón" fill style={{objectPosition:'50% 65%'}} sizes="(max-width: 520px) 100vw, (max-width: 900px) 45vw, 33vw" /></span><div className="b"><p className="fp-eyebrow">De 9:00 a.m. a 5:00 p.m.</p><h3>Pasadía</h3><p>Un día completo de kayak, pesca, hamacas, dominó y baño en la presa, con parqueo privado.</p><p className="p"><strong>RD$800</strong> por persona</p><span className="go">Ver detalles <Icon name="flecha" className="i" /></span></div></Link>
  </div>
 </div>
</section>

<section className="band band--sunk">
 <div className="wrap">
  <div className="sec-head sec-head--c">
   <h2 className="fp-brush">Incluido en tu estadía<small>camping y pasadía</small></h2>
   <p className="lead">Todo esto va en el precio, sin cargos sorpresa.</p>
  </div>
  <ul className="inc">
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="kayak" /></span>Paseo en kayak</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="nadar" /></span>Baño en la presa</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="pesca" /></span>Derecho a pesca</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="fogata" /></span>Fogata</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="hamaca" /></span>Hamacas y columpios</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="domino" /></span>Dominó y parchés</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="olla" /></span>Cocina a leña y utensilios</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="parrilla" /></span>BBQ y horno de pizza</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="cafe" /></span>Agua y café</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="ducha" /></span>Baños y duchas</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="auto" /></span>Parqueo privado</li>
   <li className="fp-feature fp-feature--stack"><span className="fp-feature__icon"><Icon name="hoja" /></span>Acceso a toda la finca</li>
  </ul>
 </div>
</section>

<section className="band">
 <div className="wrap split">
  <div className="mosaic">
   <Image src="/img/kayak-presa.jpg" alt="Dos personas en kayak en la presa" width={960} height={1280} style={{objectPosition:'50% 60%'}} sizes="(max-width: 820px) 100vw, 50vw" />
   <Image src="/img/fogata-amigas.jpg" alt="Fogata de noche en la finca" width={1200} height={1600} style={{objectPosition:'40% 65%'}} sizes="(max-width: 820px) 100vw, 50vw" />
   <Image src="/img/pesca-presa.jpg" alt="Persona pescando desde la orilla" width={828} height={1464} style={{objectPosition:'50% 55%'}} sizes="(max-width: 820px) 100vw, 50vw" />
   <Image src="/img/paddle-presa.jpg" alt="Paddle board en la presa" width={1290} height={1298} sizes="(max-width: 820px) 100vw, 50vw" />
   <Image src="/img/paseo-caballo.jpg" alt="Paseo a caballo por la finca" width={960} height={1280} sizes="(max-width: 820px) 100vw, 50vw" />
   <Image src="/img/camping-colores.jpg" alt="Casas de campaña de colores frente a la presa" width={960} height={1280} style={{objectPosition:'50% 72%'}} sizes="(max-width: 820px) 100vw, 50vw" />
  </div>
  <div className="sec-head" style={{margin:'0'}}>
   <p className="fp-eyebrow">Actividades</p>
   <h2 className="h-sec">Días de kayak, noches de fogata</h2>
   <p className="lead">Seis actividades incluidas en el precio y cuatro extras para completar el plan: paseo a caballo, bote de remo, paddle y masajes desde RD$400.</p>
   <div><Link className="fp-btn fp-btn--primary" href="/actividades">Ver todas las actividades <Icon name="flecha" className="i" /></Link></div>
  </div>
 </div>
</section>

<section className="band band--deep">
 <div className="wrap meal">
  <div className="sec-head" style={{margin:'0'}}>
   <p className="fp-eyebrow" style={{color:'var(--sun)'}}>Combo de las 3 comidas</p>
   <h2 className="h-sec" style={{color:'#FFFCF5'}}>Comida a leña servida tipo buffet</h2>
   <p className="lead" style={{color:'#D9D3C2'}}>Cena del primer día, desayuno y almuerzo del segundo. Moro, pescado frito, pollo guisado y los 3 golpes, cocinados a leña.</p>
   <p className="meal__price">RD$1,700<small>por persona · mínimo grupos de 10</small></p>
   <div><Link className="fp-btn fp-btn--light" href="/comidas">Ver el menú</Link></div>
  </div>
  <div className="plates">
   <Image src="/img/almuerzo-pescado.jpg" alt="Moro de habichuela negra, pescado frito y ensalada" width={1600} height={1600} sizes="(max-width: 820px) 100vw, 50vw" />
   <Image src="/img/cena-viveres.jpg" alt="Víveres con cebolla, salami, queso frito y huevo: los 3 golpes" width={1600} height={1067} sizes="(max-width: 820px) 100vw, 50vw" />
  </div>
 </div>
</section>

<section className="band">
 <div className="wrap">
  <div className="sec-head sec-head--c">
   <h2 className="fp-brush">Así reservas<small>solo bajo reserva previa</small></h2>
  </div>
  <ol className="steps">
   <li><span className="n">1</span><h3>Cotiza</h3><p>Elige plan, noches y personas en el cotizador. El total sale al instante.</p></li>
   <li><span className="n">2</span><h3>Escríbenos</h3><p>Envía tu cotización por WhatsApp de 5 a 3 días antes, a más tardar el jueves.</p></li>
   <li><span className="n">3</span><h3>Paga</h3><p>Transferencia a nuestras cuentas a nombre de Indy Pou. Confirmamos tu cupo.</p></li>
   <li><span className="n">4</span><h3>Llega</h3><p>Te enviamos la ubicación. Check in desde las 3:00 p.m.</p></li>
  </ol>
  <div style={{display:'flex',justifyContent:'center',marginTop:'36px'}}><Link className="fp-btn fp-btn--sun" href="/reservar">Empezar mi cotización <Icon name="flecha" className="i" /></Link></div>
 </div>
</section>

<section className="band" aria-labelledby="bodas-t">
 <div className="wrap wed-teaser">
  <Image src="/img/boda-ramo.jpg" alt="Lanzamiento del ramo frente a la presa" width={WEDDINGS[3].w} height={WEDDINGS[3].h} style={{objectPosition:'50% 55%'}} sizes="(max-width: 820px) 100vw, 50vw" />
  <div className="sec-head" style={{margin:0}}>
   <p className="fp-eyebrow">Bodas y eventos</p>
   <h2 className="h-sec" id="bodas-t">Tu boda a la orilla de la presa</h2>
   <p className="lead">Ceremonias al aire libre con el agua y las montañas de fondo. Cuéntanos tu idea y te enviamos una propuesta.</p>
   <div><Link className="fp-btn fp-btn--primary" href="/bodas">Ver bodas en la finca <Icon name="flecha" className="i" /></Link></div>
  </div>
 </div>
</section>

<section className="band band--sunk" aria-labelledby="galeria-t">
 <div className="wrap">
  <div className="sec-head sec-head--c">
   <p className="fp-eyebrow">Galería</p>
   <h2 className="h-sec" id="galeria-t">Así se vive Finca Paraíso</h2>
   <p className="lead">Lo que vas a vivir: la presa, el camping, el glamping y los extras como masajes, paddle y paseos a caballo. Toca una foto para verla en grande.</p>
  </div>
  <Gallery photos={GALLERY} limit={9} />
  <div style={{display:'flex',justifyContent:'center',gap:'12px',flexWrap:'wrap',marginTop:'32px'}}>
   <Link className="fp-btn fp-btn--primary" href="/galeria">Ver todas las fotos <Icon name="flecha" className="i" /></Link>
   <Link className="fp-btn fp-btn--sun" href="/reservar">Quiero ir</Link>
  </div>
 </div>
</section>


    </>
  );
}
