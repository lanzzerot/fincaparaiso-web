'use client';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Photo } from '@/lib/gallery';
import { Icon } from './Icon';

/** Galería en mosaico; cada foto se abre en grande (flechas, teclado y deslizar). */
export function Gallery({ photos, limit }: { photos: Photo[]; limit?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const shown = limit ? photos.slice(0, limit) : photos;
  const startX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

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

  const p = open === null ? null : photos[open];

  return (
    <>
      <ul className="gal">
        {shown.map((ph, i) => (
          <li key={ph.src}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Ver en grande: ${ph.alt}`}>
              <Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 300px" />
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
            <figcaption><span>{p.alt}</span><span>{(open ?? 0) + 1} / {photos.length}</span></figcaption>
          </figure>
          <button ref={closeBtn} type="button" className="lb__x" aria-label="Cerrar" onClick={() => setOpen(null)}>×</button>
          <button type="button" className="lb__nav lb__prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); go(-1); }}><Icon name="flecha" /></button>
          <button type="button" className="lb__nav lb__next" aria-label="Foto siguiente" onClick={(e) => { e.stopPropagation(); go(1); }}><Icon name="flecha" /></button>
        </div>
      )}
    </>
  );
}
