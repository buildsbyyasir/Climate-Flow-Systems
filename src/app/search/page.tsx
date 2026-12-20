import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { publishedPages } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Search', description: 'Search ClimateFlowSystems guides, calculators and engineering references.', path: '/search', noindex: true });

type P = { searchParams: Promise<{ q?: string }> };

export default async function Search({ searchParams }: P) {
  const q = ((await searchParams).q ?? '').trim().toLowerCase().slice(0, 100);
  const terms = q.split(/\s+/).filter(Boolean);
  const results = terms.length
    ? publishedPages()
        .map((p) => {
          const hay = [p.title, p.primaryKeyword, ...p.supporting].join(' ').toLowerCase();
          return { p, score: terms.reduce((s, t) => s + (hay.includes(t) ? 1 : 0), 0) };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score || b.p.volume - a.p.volume)
    : [];
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <Breadcrumbs crumbs={[{ name: 'Search', path: '/search' }]} />
      <h1 style={{ fontSize: 32 }}>{q ? `Results for “${q}”` : 'Search'}</h1>
      {q && results.length === 0 && <p>No published guides match yet. Try a broader term, or browse the <Link href="/tools">calculators</Link>.</p>}
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
        {results.map(({ p }) => <li key={p.url} className="card" style={{ padding: 16 }}><Link href={p.url} style={{ fontWeight: 600 }}>{p.title}</Link><span style={{ display: 'block', fontSize: 13, color: 'var(--muted)' }}>{p.format}</span></li>)}
      </ul>
    </div>
  );
}
