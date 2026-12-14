'use client';
import { useEffect, useState } from 'react';
import { PACK } from '@/lib/site';

const KEY = 'fp-pack';

export function PackList() {
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => {
    try { const v = localStorage.getItem(KEY); if (v) setDone(JSON.parse(v)); } catch {}
  }, []);
  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    setDone(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  };
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <h2 className="fp-brush fp-brush--sm">Qué traer al camping</h2>
        <span className="small">{done.length} de {PACK.length} listos</span>
      </div>
      <ul className="fp-checklist">
        {PACK.map((t, i) => (
          <li key={t}><label><input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} /><span>{t}</span></label></li>
        ))}
      </ul>
      <p className="small">Marca lo que ya empacaste; se guarda en este navegador.</p>
    </>
  );
}
