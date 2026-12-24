import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isPublished } from '@/lib/site';
import { FaqList, Formula, RefList } from '@/components/ContentParts';
import { Blocks, RelatedBox, SectionBox, headingIds } from '@/components/ArticleView';
import { PAGE_IMAGES } from '@/content/images';
import { variant } from '@/lib/summary';
import { AdSlot } from '@/components/AdSlot';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { ToolForm } from '@/components/ToolForm';
import { TOOLS, toolBySlug } from '@/lib/calc/tools';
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
      <JsonLd data={toolLd({ title: t.title, description: t.description, path, reviewed: t.reviewed })} />
      {t.faqs?.length ? <JsonLd data={faqLd(t.faqs)} /> : null}
      <Breadcrumbs crumbs={[{ name: 'Tools', path: '/tools' }, { name: t.h1.split(':')[0], path }]} />
      <div className="layout">
        <article className="primary prose">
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
          {t.steps?.length ? (
            <section aria-labelledby="how-to-use">
              <h2 id="how-to-use">How to use this calculator</h2>
              <ol>{t.steps.map((x) => <li key={x}>{x}</li>)}</ol>
            </section>
          ) : null}
          {(() => {
            const gids = t.guide ? headingIds(t.guide) : new Map<number, string>();
            const items = [{ id: 'how-to-use', text: 'How to use this calculator' }, { id: 'formula', text: 'Formula' }, ...(t.handSteps?.length ? [{ id: 'by-hand', text: 'How to calculate it by hand' }] : []),
              { id: 'example', text: t.examples?.length ? 'Worked examples' : 'Worked example' }, { id: 'assumptions', text: 'Assumptions and limits' },
              ...(t.guide ?? []).flatMap((b, i) => (b.type === 'h2' ? [{ id: gids.get(i)!, text: b.text }] : [])),
              ...(t.faqs?.length ? [{ id: 'faq', text: 'FAQs' }] : []), { id: 'related-tools', text: 'Related calculators and guides' }, { id: 'references', text: 'References' }];
            return items.length > 4 ? (
              <nav className={`toc${items.length > 7 ? ' toc-2' : ''}`} aria-label="On this page">
                <h2>On this page</h2>
                <ol>{items.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
              </nav>
            ) : null;
          })()}
          <h2 id="formula">Formula</h2>
          <Formula lines={t.formula} where={t.where} />
          <p>{t.explanation}</p>
          {t.handSteps?.length ? (
            <>
              <h2 id="by-hand">How to calculate it by hand</h2>
              <ol>{t.handSteps.map((x) => <li key={x}>{x}</li>)}</ol>
            </>
          ) : null}
          {t.examples?.length ? (
            <>
              <h2 id="example">Worked examples</h2>
              <p>Each example below was run through this calculator, so the numbers are exactly what you will see if you enter the same inputs.</p>
              <div className="table-wrap"><table className="ex-table">
                <caption>Computed with this calculator: the {t.examples.length} scenarios side by side</caption>
                <thead><tr><th scope="col">Scenario</th><th scope="col">Inputs</th><th scope="col">Result</th></tr></thead>
                <tbody>{t.examples.map((e) => (
                  <tr key={e.title}><th scope="row" style={{ fontWeight: 600 }}>{e.title}</th><td>{e.inputs.join('; ')}</td>
                    <td>{'error' in e.result ? e.result.error : `${e.result.primary.value}${e.result.primary.unit ? ` ${e.result.primary.unit}` : ''}`}</td></tr>
                ))}</tbody>
              </table></div>
              {t.examples.map((e, i) => (
                <div className="ex-card" key={e.title}>
                  <h3>Example {i + 1}: {e.title}</h3>
                  <p>{e.scenario}</p>
                  {'error' in e.result ? <p>{e.result.error}</p> : (
                    <dl>
                      <div><dt>{e.result.primary.label}</dt><dd>{e.result.primary.value}{e.result.primary.unit ? ` ${e.result.primary.unit}` : ''}</dd></div>
                      {(e.result.rows ?? []).map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
                    </dl>
                  )}
                  {'error' in e.result || !e.result.note ? null : <p className="note">{e.result.note}</p>}
                </div>
              ))}
            </>
          ) : (
            <>
              <h2 id="example">Worked example</h2>
              <p>{t.example}</p>
            </>
          )}
          <AdSlot />
          <h2 id="assumptions">Assumptions and limits</h2>
          <ul>{[...t.assumptions, ...(t.limitations ?? [])].map((a) => <li key={a}>{a}</li>)}</ul>
          {t.guide && <Blocks blocks={t.guide} path={path} />}
          {t.faqs?.length ? (<><h2 id="faq">FAQs</h2><FaqList faqs={t.faqs} /></>) : null}
          <section aria-labelledby="related-tools">
            <h2 id="related-tools">Related calculators and guides</h2>
            <ul>{t.related.filter((r) => isPublished(r.href)).map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}</ul>
          </section>
          <RefList refs={t.references} />
          {t.reviewed ? <p className="reviewed">Last reviewed <time dateTime={t.reviewed}>{new Date(t.reviewed + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time> by the ClimateFlowSystems editorial team: formulas, worked examples and sources checked. <Link href="/editorial-policy">How we research</Link></p> : null}
        </article>
        <aside>
          {PAGE_IMAGES[`/tools/${t.slug}`] && (
            <figure className="art-photo" style={{ margin: 0 }}>
              <img src={variant(PAGE_IMAGES[`/tools/${t.slug}`].src, 800)} srcSet={`${variant(PAGE_IMAGES[`/tools/${t.slug}`].src, 480)} 480w, ${variant(PAGE_IMAGES[`/tools/${t.slug}`].src, 800)} 800w`} sizes="(max-width: 820px) 100vw, 320px" width={PAGE_IMAGES[`/tools/${t.slug}`].width} height={PAGE_IMAGES[`/tools/${t.slug}`].height} alt={PAGE_IMAGES[`/tools/${t.slug}`].alt} loading="lazy" />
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
