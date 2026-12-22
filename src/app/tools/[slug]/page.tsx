import { notFound } from 'next/navigation';
import { FaqList, Formula, RefList } from '@/components/ContentParts';
import { Blocks, RelatedBox, SectionBox, headingIds } from '@/components/ArticleView';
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
              <h2 id="key-takeaways"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>Key takeaways</h2>
              <ul>{t.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>
            </section>
          )}
          {(() => {
            const gids = t.guide ? headingIds(t.guide) : new Map<number, string>();
            const items = [{ id: 'formula', text: 'Formula' }, { id: 'example', text: 'Worked example' }, { id: 'assumptions', text: 'Assumptions and limits' },
              ...(t.guide ?? []).flatMap((b, i) => (b.type === 'h2' ? [{ id: gids.get(i)!, text: b.text }] : [])),
              ...(t.faqs?.length ? [{ id: 'faq', text: 'FAQs' }] : [])];
            return items.length > 4 ? (
              <nav className={`toc${items.length > 7 ? ' toc-2' : ''}`} aria-label="On this page">
                <h2>On this page</h2>
                <ol>{items.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
              </nav>
            ) : null;
          })()}
          <h2 id="formula">Formula</h2>
          <Formula lines={t.formula} />
          <p>{t.explanation}</p>
          <h2 id="example">Worked example</h2>
          <p>{t.example}</p>
          <AdSlot />
          <h2 id="assumptions">Assumptions and limits</h2>
          <ul>{t.assumptions.map((a) => <li key={a}>{a}</li>)}</ul>
          {t.guide && <Blocks blocks={t.guide} path={path} />}
          {t.faqs?.length ? (<><h2 id="faq">FAQs</h2><FaqList faqs={t.faqs} /></>) : null}
          <RefList refs={t.references} />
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
