import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { RESOURCES } from '@/content/resources';
import { RESOURCE_ARTICLES } from '@/content/resource-articles';
import { pageMeta } from '@/lib/seo';
import { TOOLS } from '@/lib/calc/tools';

export const metadata = pageMeta({ title: 'Engineering Library: HVAC Charts & References', description: 'HVAC engineering reference charts and tables: duct size chart, air filter sizes, unit conversions and calculation methods.', path: '/resources' });

export default function Library() {
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <Breadcrumbs crumbs={[{ name: 'Engineering Library', path: '/resources' }]} />
      <h1 style={{ fontSize: 36, margin: '0 0 8px' }}>Engineering Library</h1>
      <p className="lede">Reference charts and tables, computed from published equations or manufacturer data, with the method stated.</p>
      <div className="grid3">
        {Object.entries({ ...RESOURCES, ...RESOURCE_ARTICLES } as Record<string, { title: string; description: string }>).map(([u, r]) => (
          <Link key={u} href={u} className="card" style={{ padding: 22, color: 'var(--text)' }}><strong style={{ color: 'var(--ink)' }}>{r.title}</strong><p style={{ fontSize: 14 }}>{r.description}</p></Link>
        ))}
        <Link href="/tools" className="card" style={{ padding: 22, color: 'var(--text)' }}><strong style={{ color: 'var(--ink)' }}>All {TOOLS.length} calculators</strong><p style={{ fontSize: 14 }}>Interactive engineering calculators with formulas and worked examples.</p></Link>
      </div>
    </div>
  );
}
