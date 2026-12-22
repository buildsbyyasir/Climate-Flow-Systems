import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CATEGORIES, NAV_LABEL, pagesIn, publishedPages, subcategoriesOf } from '@/lib/site';
import { navLabel } from '@/lib/navLabel';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'All Guides A–Z: Every HVAC, Airflow and IAQ Page',
  description: 'Every ClimateFlowSystems guide, calculator and reference table in one index, grouped by topic and section and listed alphabetically.',
  path: '/guides',
});

const byTitle = (a: { title: string }, b: { title: string }) => navLabel(a.title).localeCompare(navLabel(b.title), 'en');

export default function GuidesIndex() {
  const pub = publishedPages();
  const tools = pub.filter((p) => p.url.startsWith('/tools/')).sort(byTitle);
  const library = pub.filter((p) => p.url.startsWith('/resources/')).sort(byTitle);
  return (
    <div className="container az">
      <Breadcrumbs crumbs={[{ name: 'All guides A–Z', path: '/guides' }]} />
      <h1 className="hub-title">All guides A–Z</h1>
      <p className="hub-intro">Every published page on the site, {pub.length} in all, grouped by topic and section. Calculators and reference tables are listed at the end.</p>
      <nav className="fmt-nav" aria-label="Jump to topic">
        {CATEGORIES.map((c) => <a key={c.slug} href={`#${c.slug}`}>{NAV_LABEL[c.slug] ?? c.name}</a>)}
        <a href="#calculators">Calculators</a>
        <a href="#library">Engineering Library</a>
      </nav>
      {CATEGORIES.map((c) => {
        const subs = subcategoriesOf(c.slug).map((s) => ({ s, list: pagesIn(c.slug, s.slug).filter((p) => p.published && !p.url.startsWith('/tools/') && !p.url.startsWith('/resources/')).sort(byTitle) })).filter((x) => x.list.length);
        if (!subs.length) return null;
        return (
          <section key={c.slug} id={c.slug} className="az-cat">
            <h2 className="hub-h2"><Link href={`/${c.slug}`}>{c.name}</Link></h2>
            <div className="az-cols">
              {subs.map(({ s, list }) => (
                <div key={s.slug} className="az-sub">
                  <h3><Link href={`/${c.slug}/${s.slug}`}>{s.name}</Link></h3>
                  <ul>{list.map((p) => <li key={p.url}><Link href={p.url}>{navLabel(p.title)}</Link></li>)}</ul>
                </div>
              ))}
            </div>
          </section>
        );
      })}
      <section id="calculators" className="az-cat">
        <h2 className="hub-h2"><Link href="/tools">Calculators</Link></h2>
        <ul className="fmt-list">{tools.map((p) => <li key={p.url}><Link href={p.url}>{navLabel(p.title)}</Link></li>)}</ul>
      </section>
      <section id="library" className="az-cat">
        <h2 className="hub-h2"><Link href="/resources">Engineering Library</Link></h2>
        <ul className="fmt-list">{library.map((p) => <li key={p.url}><Link href={p.url}>{navLabel(p.title)}</Link></li>)}</ul>
      </section>
    </div>
  );
}
