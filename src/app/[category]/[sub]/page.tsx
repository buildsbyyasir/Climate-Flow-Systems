import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CATEGORIES, category, pagesIn, subcategoriesOf, subcategory } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.flatMap((c) => subcategoriesOf(c.slug).map((s) => ({ category: c.slug, sub: s.slug })));

type P = { params: Promise<{ category: string; sub: string }> };

export async function generateMetadata({ params }: P) {
  const { category: cs, sub } = await params;
  const c = category(cs), s = subcategory(cs, sub);
  if (!c || !s) return {};
  const live = pagesIn(cs, sub).filter((p) => p.published).length;
  // Hubs with no published pages yet stay out of the index to avoid thin pages.
  return pageMeta({ title: `${s.name} — ${c.name}`, description: `${s.name}: engineering guides, calculators and references in ${c.name}.`, path: `/${cs}/${sub}`, noindex: live === 0 });
}

export default async function SubcategoryPage({ params }: P) {
  const { category: cs, sub } = await params;
  const c = category(cs), s = subcategory(cs, sub);
  if (!c || !s) notFound();
  const pages = pagesIn(cs, sub).sort((a, b) => Number(b.published) - Number(a.published) || b.volume - a.volume);
  const formats = [...new Set(pages.map((p) => p.format))];
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <Breadcrumbs crumbs={[{ name: c.name, path: `/${cs}` }, { name: s.name, path: `/${cs}/${sub}` }]} />
      <h1 style={{ fontSize: 34, margin: '0 0 8px' }}>{s.name}</h1>
      <p className="lede">{pages.filter((p) => p.published).length} published · {pages.length} topics planned in this section.</p>
      {formats.map((fmt) => (
        <section key={fmt} style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20 }}>{fmt}s</h2>
          <div className="grid3">
            {pages.filter((p) => p.format === fmt).map((p) => (
              <div key={p.url} className="card" style={{ padding: 18 }}>
                {p.published ? <Link href={p.url} style={{ fontWeight: 600 }}>{p.title}</Link> : <span style={{ fontWeight: 600, color: 'var(--muted)' }}>{p.title}</span>}
                {!p.published && <span style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>Coming soon</span>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
