import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { publishedPages } from '@/lib/site';
import { summary, variant } from '@/lib/summary';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Search', description: 'Search ClimateFlowSystems guides, calculators and engineering references.', path: '/search', noindex: true });

type P = { searchParams: Promise<{ q?: string }> };

const SUGGEST = ['heat pump', 'MERV', 'duct size', 'humidity', 'refrigerant', 'static pressure'];

export default async function Search({ searchParams }: P) {
  const raw = ((await searchParams).q ?? '').trim().slice(0, 100);
  const q = raw.toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  const results = terms.length
    ? publishedPages()
        .map((p) => {
          const title = p.title.toLowerCase();
          const kw = [p.primaryKeyword, ...p.supporting].join(' | ').toLowerCase();
          const desc = (summary(p.url)?.description ?? '').toLowerCase();
          // Per word: title 3, keywords 2, description 1. Whole phrase in the title or main keyword ranks highest.
          let score = terms.reduce((s, t) => s + (title.includes(t) ? 3 : kw.includes(t) ? 2 : desc.includes(t) ? 1 : 0), 0);
          if (score && terms.length > 1) {
            if (title.includes(q)) score += 6; else if (p.primaryKeyword.toLowerCase().includes(q)) score += 5; else if (kw.includes(q)) score += 3;
            if (terms.every((t) => title.includes(t))) score += 2;
          }
          return { p, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score || b.p.volume - a.p.volume)
    : [];
  return (
    <div className="container search-page">
      <Breadcrumbs crumbs={[{ name: 'Search', path: '/search' }]} />
      <h1 className="hub-title">{raw ? <>Results for “{raw}”</> : 'Search the guides'}</h1>
      <form action="/search" method="get" role="search" className="search-big">
        <label htmlFor="sq" className="sr-only">Search guides, tools and references</label>
        <input id="sq" name="q" type="search" defaultValue={raw} placeholder="Try “heat pump balance point” or “20x25x1”" />
        <button className="btn" type="submit">Search</button>
      </form>
      {raw && <p className="search-count">{results.length === 0 ? 'No published page matches these words yet.' : `${results.length} ${results.length === 1 ? 'page' : 'pages'} found`}</p>}
      {(!raw || results.length === 0) && (
        <p className="search-suggest">Common searches: {SUGGEST.map((s, i) => <span key={s}>{i > 0 && ', '}<Link href={`/search?q=${encodeURIComponent(s)}`}>{s}</Link></span>)}. You can also browse the <Link href="/tools">calculators</Link>, the <Link href="/resources">Engineering Library</Link> or <Link href="/guides">every guide A–Z</Link>.</p>
      )}
      <ol className="results">
        {results.map(({ p }) => {
          const s = summary(p.url);
          return (
            <li key={p.url}>
              <Link href={p.url} className="result">
                {s?.img ? <img src={variant(s.img.src, 480)} width={160} height={90} alt="" loading="lazy" decoding="async" /> : <span className="result-ph" aria-hidden="true" />}
                <span className="result-b">
                  <span className="pcard-fmt">{p.format}</span>
                  <span className="result-t">{p.title}</span>
                  <span className="result-d">{s?.description}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
