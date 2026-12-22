import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { PageCard } from '@/components/PageCard';
import { RESOURCES } from '@/content/resources';
import { RESOURCE_ARTICLES } from '@/content/resource-articles';
import { collectionLd, pageMeta } from '@/lib/seo';
import { CATEGORIES, pageByUrl } from '@/lib/site';
import { summary } from '@/lib/summary';
import { TOOLS } from '@/lib/calc/tools';

const DESC = 'HVAC engineering reference tables: duct size chart, refrigerant PT chart, steam tables, properties of air and water, pump and pipe data and serial number decoders.';
export const metadata = pageMeta({ title: 'Engineering Library: HVAC Charts, Tables & References', description: DESC, path: '/resources' });

const GROUP_NAME: Record<string, string> = {
  'heating-cooling': 'Heat transfer & thermodynamics',
  'climate-moisture': 'Air, water & psychrometrics',
  'hvac-equipment': 'Refrigerants, pumps, piping & equipment data',
  'airflow-ducts': 'Duct design & fluid mechanics',
  ventilation: 'Ventilation',
  'indoor-air-quality': 'Filtration & indoor air quality',
  'hvac-troubleshooting': 'Maintenance',
};

export default function Library() {
  const urls = [...new Set([...Object.keys(RESOURCES), ...Object.keys(RESOURCE_ARTICLES)])].filter((u) => summary(u));
  const groups = CATEGORIES.map((c) => ({ c, list: urls.filter((u) => pageByUrl(u)?.category === c.slug) })).filter((g) => g.list.length);
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <JsonLd data={collectionLd({ name: 'Engineering Library', description: DESC, path: '/resources', items: urls.map((u) => ({ name: summary(u)!.title, path: u })) })} />
      <Breadcrumbs crumbs={[{ name: 'Engineering Library', path: '/resources' }]} />
      <h1 className="hub-title">Engineering Library</h1>
      <p className="hub-intro">Reference charts and tables used across the guides and calculators. Property values are computed from published correlations (CoolProp, ASHRAE Handbook—Fundamentals) or taken from the standard that defines them, and every table states its method, units and limits so you can check a number before you use it.</p>
      <p className="hub-stats"><span><strong>{urls.length}</strong> references</span><span><strong>{TOOLS.length}</strong> <Link href="/tools">calculators</Link></span></p>
      <nav aria-label="Library sections" className="fmt-nav">
        {groups.map((g) => <a key={g.c.slug} href={`#lib-${g.c.slug}`}>{GROUP_NAME[g.c.slug] ?? g.c.name} · {g.list.length}</a>)}
      </nav>
      {groups.map((g) => (
        <section key={g.c.slug} id={`lib-${g.c.slug}`}>
          <h2 className="hub-h2">{GROUP_NAME[g.c.slug] ?? g.c.name}</h2>
          <div className="grid4">{g.list.map((u) => <PageCard key={u} url={u} />)}</div>
        </section>
      ))}
    </div>
  );
}
