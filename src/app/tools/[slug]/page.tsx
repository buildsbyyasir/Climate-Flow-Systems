import { notFound } from 'next/navigation';
import { Blocks, RelatedBox, SectionBox } from '@/components/ArticleView';
import { PAGE_IMAGES } from '@/content/images';
import { variant } from '@/lib/summary';
import { AdSlot } from '@/components/AdSlot';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Comments } from '@/components/Comments';
import { JsonLd } from '@/components/JsonLd';
import { ToolForm } from '@/components/ToolForm';
import { TOOLS, toolBySlug } from '@/lib/calc/tools';
import { category } from '@/lib/site';
import { faqLd, pageMeta, toolLd } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.map((t) => ({ slug: t.slug }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const t = toolBySlug((await params).slug);
  return t ? pageMeta({ title: t.title, description: t.description, path: `/tools/${t.slug}`, image: PAGE_IMAGES[`/tools/${t.slug}`] }) : {};
}

export default async function ToolPage({ params }: P) {
  const t = toolBySlug((await params).slug);
  if (!t) notFound();
  const path = `/tools/${t.slug}`;
  return (
    <div className="container">
      <JsonLd data={toolLd({ title: t.title, description: t.description, path })} />
      {t.faqs?.length ? <JsonLd data={faqLd(t.faqs)} /> : null}
      <Breadcrumbs crumbs={[{ name: 'Tools', path: '/tools' }, { name: t.h1.split(':')[0], path }]} />
      <div className="layout">
        <article className="primary prose">
          <span className="pill">Calculator · {category(t.category)?.name}</span>
          <h1>{t.h1}</h1>
          <p className="intro">{t.description}</p>
          {/* No ad units inside or adjacent to the calculator. */}
          <ToolForm slug={t.slug} />
          {t.keyPoints && t.keyPoints.length > 0 && (
            <section className="keypoints" aria-labelledby="key-takeaways">
              <h2 id="key-takeaways">Key takeaways</h2>
              <ul>{t.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>
            </section>
          )}
          <h2 id="formula">Formula</h2>
          <div className="formula">{t.formula.map((f) => <span key={f}>{f}</span>)}</div>
          <p>{t.explanation}</p>
          <h2 id="example">Worked example</h2>
          <p>{t.example}</p>
          <AdSlot />
          <h2 id="assumptions">Assumptions and limits</h2>
          <ul>{t.assumptions.map((a) => <li key={a}>{a}</li>)}</ul>
          {t.guide && <Blocks blocks={t.guide} path={path} />}
          {t.faqs?.length ? (<><h2 id="faq">FAQs</h2>{t.faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p style={{ margin: '10px 0 0' }}>{f.a}</p></details>)}</>) : null}
          <h2 id="references" style={{ fontSize: 18 }}>References</h2>
          <ul>{t.references.map((r) => <li key={r} style={{ fontSize: 14 }}>{r}</li>)}</ul>
          <Comments path={path} />
        </article>
        <aside>
          {PAGE_IMAGES[`/tools/${t.slug}`] && (
            <figure className="art-photo" style={{ margin: 0 }}>
              <img src={variant(PAGE_IMAGES[`/tools/${t.slug}`].src, 800)} srcSet={`${variant(PAGE_IMAGES[`/tools/${t.slug}`].src, 480)} 480w, ${variant(PAGE_IMAGES[`/tools/${t.slug}`].src, 800)} 800w`} sizes="(max-width: 820px) 100vw, 320px" width={PAGE_IMAGES[`/tools/${t.slug}`].width} height={PAGE_IMAGES[`/tools/${t.slug}`].height} alt={PAGE_IMAGES[`/tools/${t.slug}`].alt} loading="lazy" />
              <figcaption>{PAGE_IMAGES[`/tools/${t.slug}`].caption}</figcaption>
            </figure>
          )}
          <RelatedBox links={t.related} />
          <SectionBox path={path} exclude={t.related.map((r) => r.href)} />
          <AdSlot variant="sidebar" />
        </aside>
      </div>
    </div>
  );
}
