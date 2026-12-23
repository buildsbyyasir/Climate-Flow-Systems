import Link from 'next/link';
import { Breadcrumbs } from './Breadcrumbs';
import { LEGAL } from '@/content/legal';
import { pageMeta } from '@/lib/seo';

export const legalMeta = (slug: keyof typeof LEGAL) => pageMeta({ title: LEGAL[slug].title, description: LEGAL[slug].description, path: `/${slug}` });

const POLICY_LINKS = [
  { href: '/about', label: 'About us' }, { href: '/editorial-policy', label: 'Editorial policy & methodology' },
  { href: '/advertising-disclosure', label: 'Advertising disclosure' }, { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms of use' }, { href: '/disclaimer', label: 'Disclaimer' }, { href: '/contact', label: 'Contact' },
];

export function LegalView({ slug, children }: { slug: keyof typeof LEGAL; children?: React.ReactNode }) {
  const page = LEGAL[slug];
  return (
    <div className="container">
      <Breadcrumbs crumbs={[{ name: page.title, path: `/${slug}` }]} />
      <div className="layout">
        <article className="primary prose">
          <h1>{page.title}</h1>
          {page.intro && <p className="lede">{withMail(page.intro)}</p>}
          {children}
          {page.sections.map((s) => (
            <section key={s.h}><h2>{s.h}</h2>{s.p.map((p) => <p key={p}>{withMail(p)}</p>)}</section>
          ))}
        </article>
        <aside>
          <nav className="sidebox" aria-label="Site policies">
            <h2>Site information</h2>
            <ul>{POLICY_LINKS.map((l) => <li key={l.href}>{l.href === `/${slug}` ? <span aria-current="page" className="here">{l.label}</span> : <Link href={l.href}>{l.label}</Link>}</li>)}</ul>
          </nav>
        </aside>
      </div>
    </div>
  );
}

/** Email addresses in legal text become mailto links. */
function withMail(text: string) {
  const parts = text.split(/([\w.+-]+@[\w-]+\.[\w.]+\w)/);
  return parts.map((t, i) => (i % 2 ? <a key={i} href={`mailto:${t}`}>{t}</a> : t));
}
