import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CATEGORIES, FORMATS, category, pagesIn, subcategoriesOf } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ category: c.slug }));

type P = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: P) {
  const c = category((await params).category);
  if (!c) return {};
  const live = pagesIn(c.slug).filter((p) => p.published).length;
  return pageMeta({ title: `${c.name}: Guides & Calculators`, description: `${c.name} engineering guides, comparisons, troubleshooting and calculators from ClimateFlowSystems.`, path: `/${c.slug}`, noindex: live === 0 });
}

export default async function CategoryPage({ params }: P) {
  const c = category((await params).category);
  if (!c) notFound();
  return (
    <div className="container">
      <Breadcrumbs crumbs={[{ name: c.name, path: `/${c.slug}` }]} />
      <h1 style={{ fontSize: 36, margin: '0 0 8px' }}>{c.name}</h1>
      <p className="lede">Browse by topic. Published guides are linked; topics marked “coming soon” are on our research roadmap.</p>
      <nav aria-label="Browse by format" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
        {FORMATS.map((f) => {
          const n = pagesIn(c.slug).filter((p) => p.format === f).length;
          return n ? <a key={f} href={`#fmt-${f.replace(/\W+/g, '-').toLowerCase()}`} className="pill" style={{ background: '#fff', color: 'var(--navy)', borderColor: 'var(--line)' }}>{f.endsWith('Maintenance') ? f : `${f}s`} · {n}</a> : null;
        })}
      </nav>
      <div className="grid3" style={{ paddingBottom: 40 }}>
        {subcategoriesOf(c.slug).map((s) => {
          const pages = pagesIn(c.slug, s.slug).sort((a, b) => Number(b.published) - Number(a.published) || b.volume - a.volume);
          return (
            <section key={s.slug} className="card" style={{ padding: 22 }}>
              <h2 style={{ margin: '0 0 12px', fontSize: 19 }}><Link href={`/${c.slug}/${s.slug}`} style={{ color: 'var(--ink)' }}>{s.name}</Link></h2>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8, fontSize: 14 }}>
                {pages.slice(0, 8).map((p) => <li key={p.url}>{p.published ? <Link href={p.url}>{p.title}</Link> : <span style={{ color: 'var(--muted)' }}>{p.title} <em style={{ fontSize: 12 }}>· coming soon</em></span>}</li>)}
              </ul>
              {pages.length > 8 && <Link href={`/${c.slug}/${s.slug}`} style={{ display: 'inline-block', marginTop: 12, fontSize: 14, fontWeight: 600 }}>All {pages.length} topics →</Link>}
            </section>
          );
        })}
      </div>
      {FORMATS.map((f) => {
        const list = pagesIn(c.slug).filter((p) => p.format === f).sort((a, b) => Number(b.published) - Number(a.published) || b.volume - a.volume);
        if (!list.length) return null;
        return (
          <section key={f} id={`fmt-${f.replace(/\W+/g, '-').toLowerCase()}`} style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22 }}>{f.endsWith('Maintenance') ? f : `${f}s`}</h2>
            <ul style={{ columns: '2 320px', gap: 32, paddingLeft: 18, fontSize: 15 }}>
              {list.map((p) => <li key={p.url} style={{ marginBottom: 6 }}>{p.published ? <Link href={p.url}>{p.title}</Link> : <span style={{ color: 'var(--muted)' }}>{p.title} · coming soon</span>}</li>)}
            </ul>
          </section>
        );
      })}
      <div style={{ height: 32 }} />
    </div>
  );
}
