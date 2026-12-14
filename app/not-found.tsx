import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap sec-head sec-head--c">
        <h1 className="h-display">Este sendero no existe</h1>
        <p className="lead">La página que buscas no está en la finca.</p>
        <Link className="fp-btn fp-btn--primary" href="/">Volver al inicio</Link>
      </div>
    </section>
  );
}
