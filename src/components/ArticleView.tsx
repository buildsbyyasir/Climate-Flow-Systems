import Link from 'next/link';
import type { Article, Block } from '@/content/types';
import { isPublished } from '@/lib/site';
import { AdSlot } from './AdSlot';
import { Comments } from './Comments';
import { Diagram } from './Diagrams';
import { PAGE_IMAGES } from '@/content/images';

export function ArticleView({ a, path }: { a: Article; path: string }) {
  const toc = a.blocks.filter((b): b is Extract<typeof b, { type: 'h2' }> => b.type === 'h2');
  const modified = new Date(a.modified + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  return (
    <div className="layout">
      <article className="primary prose">
        <span className="pill">{a.badge}</span>
        <h1>{a.title}</h1>
        <p className="intro">{a.intro}</p>
        <div className="meta">
          <span>By the ClimateFlowSystems Editorial Team</span>
          <span>Updated <time dateTime={a.modified}>{modified}</time></span>
          <span>{a.readMin} min read</span>
          <Link href="/editorial-policy">How we research</Link>
        </div>
        {PAGE_IMAGES[path] && (
          <figure className="art-photo">
            <img src={PAGE_IMAGES[path].src} width={PAGE_IMAGES[path].width} height={PAGE_IMAGES[path].height} alt={PAGE_IMAGES[path].alt} fetchPriority="high" />
            <figcaption>{PAGE_IMAGES[path].caption}</figcaption>
          </figure>
        )}
        {toc.length > 2 && (
          <nav className="toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}{a.faqs.length > 0 && <li><a href="#faq">FAQs</a></li>}</ol>
          </nav>
        )}
        <Blocks blocks={a.blocks} />
        {a.faqs.length > 0 && (
          <>
            <h2 id="faq">FAQs</h2>
            {a.faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p style={{ margin: '10px 0 0' }}>{f.a}</p></details>)}
          </>
        )}
        <section style={{ borderTop: '1px solid var(--line-soft)', marginTop: 32, paddingTop: 16 }}>
          <h2 style={{ fontSize: 18, marginTop: 0 }}>References</h2>
          <ul style={{ fontSize: 14 }}>{a.references.map((r) => <li key={r} style={{ fontSize: 14 }}>{r}</li>)}</ul>
        </section>
        <AdSlot />
        {a.comments && <Comments path={path} />}
      </article>
      <aside>
        <RelatedBox links={a.related} />
        <AdSlot variant="sidebar" />
      </aside>
    </div>
  );
}

export function RelatedBox({ links, title = 'Related tools & guides' }: { links: { href: string; label: string }[]; title?: string }) {
  const live = links.filter((l) => isPublished(l.href));
  if (!live.length) return null;
  return <div className="sidebox"><h2>{title}</h2><ul>{live.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></div>;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
        {blocks.map((b, i) => {
          switch (b.type) {
            case 'h2': return <h2 key={i} id={b.id}>{b.text}</h2>;
            case 'h3': return <h3 key={i}>{b.text}</h3>;
            case 'p': return <p key={i}>{b.text}</p>;
            case 'ul': return <ul key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>;
            case 'ol': return <ol key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ol>;
            case 'table': return (
              <div className="table-wrap" key={i}><table>
                {b.caption && <caption>{b.caption}</caption>}
                <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => k === 0 ? <th key={k} scope="row" style={{ fontWeight: 600 }}>{c}</th> : <td key={k}>{c}</td>)}</tr>)}</tbody>
              </table></div>
            );
            case 'callout': return <div key={i} className={`callout ${b.tone}`} role={b.tone === 'safety' ? 'note' : undefined}><strong>{b.title}.</strong> {b.text}</div>;
            case 'formula': return <div key={i} className="formula">{b.lines.map((l) => <span key={l}>{l}</span>)}{b.where && <small>{b.where}</small>}</div>;
            case 'figure': return <figure key={i}><Diagram name={b.diagram} /><figcaption>{b.caption}</figcaption></figure>;
            case 'process': return (
              <figure key={i} className="flow-fig">
                <ol className={`flow${b.steps.length > 4 ? ' flow-v' : ''}`} aria-label={b.caption}>
                  {b.steps.map((st, j) => <li key={j}><span className="flow-n">{j + 1}</span><strong>{st.label}</strong>{st.sub && <span>{st.sub}</span>}</li>)}
                </ol>
                <figcaption>{b.caption}</figcaption>
              </figure>
            );
            case 'bars': {
              const max = Math.max(...b.items.map((x) => x.value));
              return (
                <figure key={i} className="bars-fig">
                  <div className="bars" role="img" aria-label={`${b.caption}: ${b.items.map((x) => `${x.label} ${x.value} ${b.unit}`).join('; ')}`}>
                    {b.items.map((x) => (
                      <div key={x.label} className="bar-row"><span className="bar-l">{x.label}</span><span className="bar-t"><span className="bar-f" style={{ width: `${(x.value / max) * 100}%` }} /></span><span className="bar-v">{x.value.toLocaleString('en-US')} {b.unit}</span></div>
                    ))}
                  </div>
                  <figcaption>{b.caption} <em>{b.note}</em></figcaption>
                </figure>
              );
            }
            case 'ad': return <AdSlot key={i} />;
          }
        })}
    </>
  );
}
