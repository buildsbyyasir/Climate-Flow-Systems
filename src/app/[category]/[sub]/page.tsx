import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { PageCard } from '@/components/PageCard';
import { SUB_HUBS } from '@/content/hubs';
import { PAGE_IMAGES } from '@/content/images';
import { formatAnchor, formatPlural, monthYear } from '@/lib/formats';
import { CATEGORIES, FORMATS, category, pagesIn, subcategoriesOf, subcategory } from '@/lib/site';
import { collectionLd, pageMeta } from '@/lib/seo';
import { lastModified } from '@/lib/summary';

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.flatMap((c) => subcategoriesOf(c.slug).map((s) => ({ category: c.slug, sub: s.slug })));

type P = { params: Promise<{ category: string; sub: string }> };

const live = (cat: string, sub: string) => pagesIn(cat, sub).filter((p) => p.published).sort((a, b) => b.volume - a.volume);

export async function generateMetadata({ params }: P) {
  const { category: cs, sub } = await params;
  const c = category(cs), s = subcategory(cs, sub);
  if (!c || !s) return {};
  const h = SUB_HUBS[`${cs}/${sub}`];
  const list = live(cs, sub);
  const first = list.find((p) => PAGE_IMAGES[p.url]);
  // Hubs with no published pages stay out of the index to avoid thin pages.
  return pageMeta({ title: h?.title ?? `${s.name} — ${c.name}`, description: h?.description ?? `${s.name}: guides, calculators and references in ${c.name}.`, path: `/${cs}/${sub}`, noindex: list.length === 0, image: first ? PAGE_IMAGES[first.url] : undefined });
}

export default async function SubcategoryPage({ params }: P) {
  const { category: cs, sub } = await params;
  const c = category(cs), s = subcategory(cs, sub);
  if (!c || !s) notFound();
  const h = SUB_HUBS[`${cs}/${sub}`];
  const pages = live(cs, sub);
  const formats = FORMATS.filter((f) => pages.some((p) => p.format === f));
  // Group by format only when the groups are big enough to read as sections; small hubs show one grid.
  const grouped = pages.length > 8 && formats.filter((f) => pages.filter((p) => p.format === f).length >= 2).length * 2 >= formats.length;
  const updated = pages.map((p) => lastModified(p.url)).sort().pop();
  const siblings = subcategoriesOf(cs).filter((x) => x.slug !== sub && live(cs, x.slug).length);
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <JsonLd data={collectionLd({ name: s.name, description: h?.description ?? '', path: `/${cs}/${sub}`, items: pages.map((p) => ({ name: p.title, path: p.url })) })} />
      <Breadcrumbs crumbs={[{ name: c.name, path: `/${cs}` }, { name: s.name, path: `/${cs}/${sub}` }]} />
      <h1 className="hub-title">{s.name}</h1>
      {h && <p className="hub-intro">{h.intro}</p>}
      <p className="hub-stats"><span><strong>{pages.length}</strong> {pages.length === 1 ? 'guide' : 'guides'}</span>{updated && <span>Updated {monthYear(updated)}</span>}<span>Part of <Link href={`/${cs}`}>{c.name}</Link></span></p>
      {grouped && formats.length > 1 && (
        <nav aria-label="Jump to format" className="fmt-nav">
          {formats.map((f) => <a key={f} href={`#${formatAnchor(f)}`}>{formatPlural(f)} · {pages.filter((p) => p.format === f).length}</a>)}
        </nav>
      )}
      {grouped ? formats.map((f) => (
        <section key={f} id={formatAnchor(f)}>
          <h2 className="hub-h2">{formatPlural(f)}</h2>
          <div className="grid4">{pages.filter((p) => p.format === f).map((p) => <PageCard key={p.url} url={p.url} />)}</div>
        </section>
      )) : (
        <section>
          <h2 className="hub-h2">All {s.name} guides</h2>
          <div className="grid4">{pages.map((p) => <PageCard key={p.url} url={p.url} />)}</div>
        </section>
      )}
      {siblings.length > 0 && (
        <section>
          <h2 className="hub-h2">More in {c.name}</h2>
          <nav aria-label={`More in ${c.name}`} className="fmt-nav">
            {siblings.map((x) => <Link key={x.slug} href={`/${cs}/${x.slug}`}>{x.name} · {live(cs, x.slug).length}</Link>)}
          </nav>
        </section>
      )}
    </div>
  );
}
