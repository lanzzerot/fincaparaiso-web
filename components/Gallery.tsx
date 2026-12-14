'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CATS, type Cat, type Photo } from '@/lib/gallery';
import { Icon } from './Icon';

/**
 * Galería en mosaico; cada foto se abre en grande (flechas, teclado y deslizar).
 * Las fotos con `extra` muestran su precio y un botón para reservarlas.
 */
export function Gallery({ photos, limit, filters }: { photos: Photo[]; limit?: number; filters?: boolean }) {
  const [cat, setCat] = useState<Cat | 'todo'>('todo');
  const [open, setOpen] = useState<number | null>(null);
  const startX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const list = useMemo(() => {
    const f = cat === 'todo' ? photos : photos.filter((p) => p.cat?.includes(cat));
    return limit ? f.slice(0, limit) : f;
  }, [photos, cat, limit]);
  const cats = useMemo(() => CATS.filter((c) => c.id === 'todo' || photos.some((p) => p.cat?.includes(c.id as Cat))), [photos]);

  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, go]);

  const p = open === null ? null : list[open];

  return (
    <>
      {filters && (
        <div className="fp-chips gal-filters" role="group" aria-label="Filtrar fotos">
          {cats.map((c) => (
            <button key={c.id} type="button" className="fp-chip" aria-pressed={cat === c.id} onClick={() => { setCat(c.id); setOpen(null); }}>
              {c.id === 'extras' && <Icon name="spa" />}{c.label}
            </button>
          ))}
        </div>
      )}
      <ul className="gal">
        {list.map((ph, i) => (
          <li key={ph.src}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Ver en grande: ${ph.alt}`}>
              <Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 300px" />
              {ph.extra && <em className="gal__tag">{ph.extra}</em>}
              <span>{ph.alt}</span>
            </button>
          </li>
        ))}
      </ul>

      {p && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={p.alt} onClick={() => setOpen(null)}
          onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (startX.current === null) return; const dx = e.changedTouches[0].clientX - startX.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); startX.current = null; }}>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="100vw" priority />
            <figcaption>
              <span>{p.alt}{p.extra && <b className="lb__extra">{p.extra}</b>}</span>
              <span className="lb__side">
                {p.href && <Link className="fp-btn fp-btn--sun fp-btn--sm" href={p.href} onClick={() => setOpen(null)}>Reservar</Link>}
                <span className="lb__count">{(open ?? 0) + 1} / {list.length}</span>
              </span>
            </figcaption>
          </figure>
          <button ref={closeBtn} type="button" className="lb__x" aria-label="Cerrar" onClick={() => setOpen(null)}>×</button>
          <button type="button" className="lb__nav lb__prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); go(-1); }}><Icon name="flecha" /></button>
          <button type="button" className="lb__nav lb__next" aria-label="Foto siguiente" onClick={(e) => { e.stopPropagation(); go(1); }}><Icon name="flecha" /></button>
        </div>
      )}
    </>
  );
}
