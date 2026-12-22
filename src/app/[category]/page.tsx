import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { PageCard } from '@/components/PageCard';
import { CATEGORY_HUBS, SUB_HUBS } from '@/content/hubs';
import { PAGE_IMAGES } from '@/content/images';
import { formatAnchor, formatPlural, monthYear } from '@/lib/formats';
import { CATEGORIES, FORMATS, category, pagesIn, subcategoriesOf } from '@/lib/site';
import { collectionLd, pageMeta } from '@/lib/seo';
import { lastModified, variant } from '@/lib/summary';

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ category: c.slug }));

type P = { params: Promise<{ category: string }> };

const live = (cat: string, sub?: string) => pagesIn(cat, sub).filter((p) => p.published).sort((a, b) => b.volume - a.volume);

export async function generateMetadata({ params }: P) {
  const c = category((await params).category);
  if (!c) return {};
  const h = CATEGORY_HUBS[c.slug];
  const first = live(c.slug).find((p) => PAGE_IMAGES[p.url]);
  return pageMeta({ title: h?.title ?? c.name, description: h?.description ?? `${c.name} guides and calculators.`, path: `/${c.slug}`, noindex: live(c.slug).length === 0, image: first ? PAGE_IMAGES[first.url] : undefined });
}

export default async function CategoryPage({ params }: P) {
  const c = category((await params).category);
  if (!c) notFound();
  const h = CATEGORY_HUBS[c.slug];
  const pages = live(c.slug);
  const subs = subcategoriesOf(c.slug).filter((s) => live(c.slug, s.slug).length);
  const calc = pages.filter((p) => p.format === 'Calculator').length;
  const refs = pages.filter((p) => p.format === 'Technical Resource').length;
  const updated = pages.map((p) => lastModified(p.url)).sort().pop()!;
  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <JsonLd data={collectionLd({ name: c.name, description: h?.description ?? '', path: `/${c.slug}`, items: pages.map((p) => ({ name: p.title, path: p.url })) })} />
      <Breadcrumbs crumbs={[{ name: c.name, path: `/${c.slug}` }]} />
      <h1 className="hub-title">{c.name}</h1>
      {h && <p className="hub-intro">{h.intro}</p>}
      <p className="hub-stats"><span><strong>{pages.length}</strong> guides</span><span><strong>{subs.length}</strong> sections</span>{calc > 0 && <span><strong>{calc}</strong> {calc === 1 ? 'calculator' : 'calculators'}</span>}{refs > 0 && <span><strong>{refs}</strong> {refs === 1 ? 'reference table' : 'reference tables'}</span>}<span>Updated {monthYear(updated)}</span></p>

      {h?.start && (
        <>
          <h2 className="hub-h2">Start here</h2>
          <div className="grid3">{h.start.map((u) => <PageCard key={u} url={u} />)}</div>
        </>
      )}

      <h2 className="hub-h2">Sections</h2>
      <div className="grid3">
        {subs.map((s) => {
          const list = live(c.slug, s.slug);
          // Skip photos already shown in the Start here row so the same picture never appears twice on the page.
          const img = list.filter((p) => !(h?.start ?? []).includes(p.url)).map((p) => PAGE_IMAGES[p.url]).find(Boolean) ?? list.map((p) => PAGE_IMAGES[p.url]).find(Boolean);
          const sh = SUB_HUBS[`${c.slug}/${s.slug}`];
          return (
            <section key={s.slug} className="card sub-card">
              {img && <Link href={`/${c.slug}/${s.slug}`} className="sub-img" tabIndex={-1} aria-hidden="true"><img src={variant(img.src, 480)} width={480} height={210} alt={img.alt} loading="lazy" decoding="async" /></Link>}
              <div className="sub-b">
                <h2><Link href={`/${c.slug}/${s.slug}`}>{s.name}</Link></h2>
                {sh && <p>{sh.description}</p>}
                <ul>{list.slice(0, 4).map((p) => <li key={p.url}><Link href={p.url}>{p.title.split(':')[0]}</Link></li>)}</ul>
                <Link className="all" href={`/${c.slug}/${s.slug}`}>All {list.length} {list.length === 1 ? 'guide' : 'guides'} →</Link>
              </div>
            </section>
          );
        })}
      </div>

      <h2 className="hub-h2">Browse by format</h2>
      <nav aria-label="Browse by format" className="fmt-nav">
        {FORMATS.map((f) => {
          const n = pages.filter((p) => p.format === f).length;
          return n ? <a key={f} href={`#${formatAnchor(f)}`}>{formatPlural(f)} · {n}</a> : null;
        })}
      </nav>
      {FORMATS.map((f) => {
        const list = pages.filter((p) => p.format === f);
        if (!list.length) return null;
        return (
          <section key={f} id={formatAnchor(f)}>
            <h3 style={{ fontSize: 19, margin: '28px 0 10px' }}>{formatPlural(f)}</h3>
            <ul className="fmt-list">{list.map((p) => <li key={p.url}><Link href={p.url}>{p.title}</Link></li>)}</ul>
          </section>
        );
      })}
    </div>
  );
}
