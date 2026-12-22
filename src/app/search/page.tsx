import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { publishedPages } from '@/lib/site';
import { summary } from '@/lib/summary';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Search', description: 'Search ClimateFlowSystems guides, calculators and engineering references.', path: '/search', noindex: true });

type P = { searchParams: Promise<{ q?: string }> };

export default async function Search({ searchParams }: P) {
  const q = ((await searchParams).q ?? '').trim().toLowerCase().slice(0, 100);
  const terms = q.split(/\s+/).filter(Boolean);
  const results = terms.length
    ? publishedPages()
        .map((p) => {
          const head = [p.title, p.primaryKeyword, ...p.supporting].join(' ').toLowerCase();
          const desc = (summary(p.url)?.description ?? '').toLowerCase();
          return { p, score: terms.reduce((s, t) => s + (head.includes(t) ? 2 : desc.includes(t) ? 1 : 0), 0) };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score || b.p.volume - a.p.volume)
    : [];
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <Breadcrumbs crumbs={[{ name: 'Search', path: '/search' }]} />
      <h1 className="hub-title">{q ? `Results for “${q}”` : 'Search'}</h1>
      {q && results.length === 0 && <p>No published guides match yet. Try a broader term, or browse the <Link href="/tools">calculators</Link>.</p>}
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
        {results.map(({ p }) => <li key={p.url} className="card" style={{ padding: 16 }}><Link href={p.url} style={{ fontWeight: 600 }}>{p.title}</Link><span style={{ display: 'block', fontSize: 14, color: '#4b5563', margin: '4px 0' }}>{summary(p.url)?.description}</span><span style={{ display: 'block', fontSize: 12.5, color: 'var(--muted)' }}>{p.format}</span></li>)}
      </ul>
    </div>
  );
}
