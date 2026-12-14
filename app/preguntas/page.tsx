import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { BreadcrumbLd } from '@/components/Breadcrumb';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { FAQ } from '@/lib/site';


export const metadata: Metadata = pageMeta({ title: 'Preguntas frecuentes', description: 'Días de apertura, reservas, pagos, cancelación, check in, mascotas y cómo llegar a Finca Paraíso en Jayaco, Bonao.', path: '/preguntas' });

export default function PreguntasPage() {
  const ld = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <section className="band" style={{ paddingTop: 'clamp(32px,5vw,56px)' }}>
      <BreadcrumbLd name={'Preguntas frecuentes'} path="/preguntas" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="wrap">
        <div className="sec-head sec-head--c">
          <p className="crumb crumb--dk"><Link href="/">Inicio</Link> / Preguntas</p>
          <h1 className="h-display">Preguntas frecuentes</h1>
          <div className="fp-divider" role="presentation"><Icon name="hoja" className="i" /></div>
        </div>
        <div className="faq">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}</summary><p className="a">{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
