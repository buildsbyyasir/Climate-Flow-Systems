import Link from 'next/link';
import type { Article, Block } from '@/content/types';
import { isPublished, pageByUrl, pagesIn, subcategory } from '@/lib/site';
import { AdSlot } from './AdSlot';
import { Comments } from './Comments';
import { Diagram } from './Diagrams';
import { PAGE_IMAGES } from '@/content/images';
import { BASE, Linker } from '@/lib/autolink';
import { variant } from '@/lib/summary';

/** Section ids, made unique so two sections with the same id never break anchors. */
export function headingIds(blocks: Block[]): Map<number, string> {
  const used = new Set<string>(['faq', 'key-takeaways', 'references', 'comments-h', 'formula', 'example', 'assumptions']);
  const out = new Map<number, string>();
  blocks.forEach((b, i) => {
    if (b.type !== 'h2') return;
    let id = b.id; let n = 2;
    while (used.has(id)) id = `${b.id}-${n++}`;
    used.add(id); out.set(i, id);
  });
  return out;
}

export function ArticleView({ a, path }: { a: Article; path: string }) {
  const ids = headingIds(a.blocks);
  const toc = a.blocks.flatMap((b, i) => (b.type === 'h2' ? [{ id: ids.get(i)!, text: b.text }] : []));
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
            <img src={PAGE_IMAGES[path].src} srcSet={`${variant(PAGE_IMAGES[path].src, 800)} 800w, ${PAGE_IMAGES[path].src} 1536w`} sizes="(max-width: 820px) 100vw, 780px" width={PAGE_IMAGES[path].width} height={PAGE_IMAGES[path].height} alt={PAGE_IMAGES[path].alt} fetchPriority="high" />
            <figcaption>{PAGE_IMAGES[path].caption}</figcaption>
          </figure>
        )}
        {a.keyPoints && a.keyPoints.length > 0 && (
          <section className="keypoints" aria-labelledby="key-takeaways">
            <h2 id="key-takeaways"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>Key takeaways</h2>
            <ul>{a.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>
          </section>
        )}
        {toc.length > 2 && (
          <nav className="toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}{a.faqs.length > 0 && <li><a href="#faq">FAQs</a></li>}</ol>
          </nav>
        )}
        <Blocks blocks={a.blocks} path={path} />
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
        <SectionBox path={path} exclude={a.related.map((r) => r.href)} />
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

/** Up to four other guides from the same section, favouring pages that are linked least elsewhere. */
export function SectionBox({ path, exclude }: { path: string; exclude: string[] }) {
  const me = pageByUrl(path);
  if (!me) return null;
  const s = subcategory(me.category, me.subcategory);
  const all = pagesIn(me.category, me.subcategory)
    .filter((p) => p.published && p.url !== path && !exclude.includes(p.url))
    .sort((x, y) => (BASE.get(x.url) ?? 0) - (BASE.get(y.url) ?? 0) || y.volume - x.volume);
  // Two least-linked pages, then two more chosen by a stable rotation so every sibling gets linked from somewhere.
  const rest = all.slice(2);
  const h = [...path].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const list = [...all.slice(0, 2), ...rest.map((_, i) => rest[(h + i) % rest.length]).slice(0, 2)];
  if (!list.length || !s) return null;
  return (
    <div className="sidebox">
      <h2>More in {s.name}</h2>
      <ul>{list.map((p) => <li key={p.url}><Link href={p.url}>{p.title.split(':')[0]}</Link></li>)}</ul>
      <Link href={`/${me.category}/${me.subcategory}`} style={{ display: 'inline-block', marginTop: 10, fontSize: 13, fontWeight: 600 }}>All {s.name} guides →</Link>
    </div>
  );
}

export function Blocks({ blocks, path }: { blocks: Block[]; path?: string }) {
  const ids = headingIds(blocks);
  const L = path ? new Linker(path) : null;
  return (
    <>
        {blocks.map((b, i) => {
          switch (b.type) {
            case 'h2': return <h2 key={i} id={ids.get(i)}>{b.text}</h2>;
            case 'h3': return <h3 key={i}>{b.text}</h3>;
            case 'p': return <p key={i}>{L ? L.link(b.text) : b.text}</p>;
            case 'ul': return <ul key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>;
            case 'ol': return <ol key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ol>;
            case 'table': return (
              <div className="table-wrap" key={i}><table>
                {b.caption && <caption>{b.caption}</caption>}
                <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => k === 0 ? <th key={k} scope="row" style={{ fontWeight: 600 }}>{c}</th> : <td key={k}>{c}</td>)}</tr>)}</tbody>
              </table></div>
            );
            case 'callout': return (
              <aside key={i} className={`callout ${b.tone}`} aria-label={b.title}>
                <p className="callout-head"><CalloutIcon tone={b.tone} />{b.title}</p>
                <p className="callout-body">{b.text}</p>
              </aside>
            );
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

const CALLOUT_ICON: Record<string, string> = {
  safety: 'M12 3l10 18H2L12 3zM12 10v5M12 18h.01',
  note: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 11v6M12 7h.01',
  pro: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5z',
  key: 'M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8L12 2z',
};

function CalloutIcon({ tone }: { tone: string }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={CALLOUT_ICON[tone]} /></svg>;
}
