'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/site';
import { Icon } from './Icon';

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={'top' + (open ? ' open' : '')} id="top">
      <nav className="fp-nav" aria-label="Principal">
        <Link className="fp-nav__logo" href="/"><img src="/img/logo.svg" alt="Finca Paraíso, proyecto ecológico" width={164} height={102} /></Link>
        <ul className="fp-nav__links" id="menu">
          {NAV.map((l) => (
            <li key={l.href}><Link href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.label}</Link></li>
          ))}
        </ul>
        <button className="burger" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <Icon name="menu" className="i" />
        </button>
        <Link className="fp-btn fp-btn--sun fp-btn--sm" href="/reservar">Reservar</Link>
      </nav>
    </header>
  );
}
