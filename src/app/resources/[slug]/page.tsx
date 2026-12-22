import { notFound } from 'next/navigation';
import { RefList, SourceTag } from '@/components/ContentParts';
import { AdSlot } from '@/components/AdSlot';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { RESOURCES } from '@/content/resources';
import { RESOURCE_ARTICLES } from '@/content/resource-articles';
import { ArticleView } from '@/components/ArticleView';
import { PAGE_IMAGES } from '@/content/images';
import { articleLd, faqLd, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => [...new Set([...Object.keys(RESOURCES), ...Object.keys(RESOURCE_ARTICLES)])].map((u) => ({ slug: u.split('/').pop()! }));
type P = { params: Promise<{ slug: string }> };
const D = '2026-12-20';

export async function generateMetadata({ params }: P) {
  const path = `/resources/${(await params).slug}`;
  const a = RESOURCE_ARTICLES[path];
  if (a) return pageMeta({ title: a.seoTitle, description: a.description, path, type: 'article', modified: a.modified, image: PAGE_IMAGES[path] });
  const r = RESOURCES[path];
  return r ? pageMeta({ title: r.seoTitle, description: r.description, path, type: 'article', image: PAGE_IMAGES[path] }) : {};
}

export default async function ResourcePage({ params }: P) {
  const path = `/resources/${(await params).slug}`;
  const a = RESOURCE_ARTICLES[path];
  if (a) return (
    <div className="container">
      <JsonLd data={articleLd({ title: a.title, short: a.seoTitle, description: a.description, path, published: a.published, modified: a.modified, image: PAGE_IMAGES[path]?.src })} />
      {a.faqs.length > 0 && <JsonLd data={faqLd(a.faqs)} />}
      <Breadcrumbs crumbs={[{ name: 'Engineering Library', path: '/resources' }, { name: a.title.split(':')[0], path }]} />
      <ArticleView a={a} path={path} />
    </div>
  );
  const r = RESOURCES[path];
  if (!r) notFound();
  return (
    <div className="container">
      <JsonLd data={articleLd({ title: r.title, description: r.description, path, published: D, modified: D, image: PAGE_IMAGES[path]?.src })} />
      <Breadcrumbs crumbs={[{ name: 'Engineering Library', path: '/resources' }, { name: r.title.split(':')[0], path }]} />
      <article className="prose" style={{ maxWidth: 900, paddingBottom: 64 }}>
        <span className="pill">Technical Resource</span>
        <h1>{r.title}</h1>
        <p className="intro">{r.intro}</p>
        <div className="table-wrap"><table>
          <caption><SourceTag text={r.table.caption} />{r.table.caption}</caption>
          <thead><tr>{r.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{r.table.rows.map((row) => <tr key={row[0]}>{row.map((c, i) => i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table></div>
        <h2>Notes</h2>
        <ul>{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        <AdSlot />
        <RefList refs={r.references} />
      </article>
    </div>
  );
}
