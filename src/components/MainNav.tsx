'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { IconPart } from '@/lib/categoryMeta';

export type MenuData = {
  slug: string;
  label: string;
  name: string;
  groups: { slug: string; name: string; links: { title: string; url: string; published: boolean }[] }[];
  feature: { title: string; description: string; href: string } | null;
  icon: IconPart[];
  blurb: string;
}[];

export function CatIcon({ parts, size = 22 }: { parts: IconPart[]; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {parts.map((p, i) => p.t === 'path' ? <path key={i} d={p.d} /> : p.t === 'circle' ? <circle key={i} cx={p.cx} cy={p.cy} r={p.r} /> : <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.rx} />)}
    </svg>
  );
}

/** Disclosure-pattern mega menu: click/Enter opens, Escape and outside click close, works without hover. */
export function MainNav({ menu }: { menu: MenuData }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const path = usePathname();

  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, []);

  return (
    <nav className="mainnav" aria-label="Main" ref={ref}>
      <div className="container">
        <button className="menu-toggle" aria-expanded={mobile} aria-controls="top-list" onClick={() => setMobile((m) => !m)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          Menu
        </button>
        <ul id="top-list" className={`top-list${mobile ? ' open' : ''}`}>
          <li><Link href="/" className="top home" aria-label="Home" aria-current={path === '/' ? 'page' : undefined}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3Z" /></svg></Link></li>
          {menu.map((c) => {
            const isOpen = open === c.slug;
            const active = path.startsWith(`/${c.slug}`);
            return (
              <li key={c.slug}>
                <button className="top" aria-expanded={isOpen} aria-controls={`mega-${c.slug}`} aria-current={active ? 'page' : undefined} onClick={() => setOpen(isOpen ? null : c.slug)}>
                  {c.label} <span className="caret" aria-hidden="true">{isOpen ? '▴' : '▾'}</span>
                </button>
                {isOpen && (
                  <div className="mega" id={`mega-${c.slug}`}>
                    <div className="mega-inner">
                      <div className="mega-main">
                        <div className="mega-head">
                          <span className="mega-ico"><CatIcon parts={c.icon} /></span>
                          <span className="mega-title"><strong>{c.name}</strong><span>{c.blurb}</span></span>
                          <Link className="mega-all" href={`/${c.slug}`}>View all guides →</Link>
                        </div>
                        <div className="mega-cols">
                          {c.groups.map((g) => (
                            <div key={g.slug} className="mega-group">
                              <h3><Link href={`/${c.slug}/${g.slug}`}>{g.name}</Link></h3>
                              {g.links.length > 0 ? (
                                <ul>{g.links.map((l) => <li key={l.url}><Link href={l.url}>{l.title}</Link></li>)}</ul>
                              ) : (
                                <Link className="mega-overview" href={`/${c.slug}/${g.slug}`}>Topic overview →</Link>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mega-feature">
                        {c.feature ? (
                          <>
                            <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.8, color: '#8FD0C5' }}>Featured tool</span>
                            <strong>{c.feature.title}</strong>
                            <span>{c.feature.description}</span>
                            <Link className="btn" href={c.feature.href} style={{ alignSelf: 'flex-start', fontSize: 14, padding: '10px 16px' }}>Open Calculator →</Link>
                          </>
                        ) : <strong>{c.name}</strong>}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
