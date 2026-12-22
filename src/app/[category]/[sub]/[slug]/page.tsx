import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { ARTICLES } from '@/content/articles';
import { PAGE_IMAGES } from '@/content/images';
import { category, subcategory } from '@/lib/site';
import { articleLd, faqLd, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(ARTICLES).map((u) => { const [, category, sub, slug] = u.split('/'); return { category, sub, slug }; });

type P = { params: Promise<{ category: string; sub: string; slug: string }> };
const urlOf = (p: { category: string; sub: string; slug: string }) => `/${p.category}/${p.sub}/${p.slug}`;

export async function generateMetadata({ params }: P) {
  const path = urlOf(await params);
  const a = ARTICLES[path];
  return a ? pageMeta({ title: a.seoTitle, description: a.description, path, type: 'article', modified: a.modified, image: PAGE_IMAGES[path] }) : {};
}

export default async function ContentPage({ params }: P) {
  const p = await params;
  const path = urlOf(p);
  const a = ARTICLES[path];
  const c = category(p.category), s = subcategory(p.category, p.sub);
  if (!a || !c || !s) notFound();
  return (
    <div className="container">
      <JsonLd data={articleLd({ title: a.title, short: a.seoTitle, description: a.description, path, published: a.published, modified: a.modified, image: PAGE_IMAGES[path]?.src })} />
      {a.faqs.length > 0 && <JsonLd data={faqLd(a.faqs)} />}
      <Breadcrumbs crumbs={[{ name: c.name, path: `/${c.slug}` }, { name: s.name, path: `/${c.slug}/${s.slug}` }, { name: a.title.split(':')[0], path }]} />
      <ArticleView a={a} path={path} />
    </div>
  );
}
