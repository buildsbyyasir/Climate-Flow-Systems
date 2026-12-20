import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { TOOLS } from '@/lib/calc/tools';
import { category } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'HVAC Calculators & Engineering Tools', description: 'Free HVAC and airflow calculators: CFM, duct size, static pressure, BTU, dehumidifier, ventilation rate, flow rate, Darcy–Weisbach and unit conversions.', path: '/tools' });

export default function Tools() {
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <Breadcrumbs crumbs={[{ name: 'Tools', path: '/tools' }]} />
      <h1 style={{ fontSize: 36, margin: '0 0 8px' }}>HVAC Calculators &amp; Engineering Tools</h1>
      <p className="lede">Every calculator shows its formula, assumptions and a worked example, and is unit-tested against reference values.</p>
      <div className="grid3">
        {TOOLS.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card" style={{ padding: 22, color: 'var(--text)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="pill" style={{ alignSelf: 'flex-start', fontSize: 12, padding: '3px 10px' }}>{category(t.category)?.name}</span>
            <strong style={{ color: 'var(--ink)', fontSize: 17 }}>{t.h1}</strong>
            <span style={{ fontSize: 14, color: '#374151' }}>{t.description}</span>
            <span style={{ fontFamily: "'Times New Roman', serif", fontSize: 17, color: 'var(--ink)' }}>{t.formula[0]}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
