import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { PAGE_IMAGES } from '@/content/images';
import { TOOLS } from '@/lib/calc/tools';
import { CATEGORIES } from '@/lib/site';
import { collectionLd, pageMeta } from '@/lib/seo';
import { variant } from '@/lib/summary';

const DESC = 'Free HVAC calculators: BTU and heat loss, CFM, duct size, static pressure, dehumidifier size, psychrometrics, ventilation rate, fan laws and unit conversions.';
export const metadata = pageMeta({ title: 'HVAC Calculators & Engineering Tools', description: DESC, path: '/tools' });

export default function Tools() {
  const groups = CATEGORIES.map((c) => ({ c, list: TOOLS.filter((t) => t.category === c.slug) })).filter((g) => g.list.length);
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <JsonLd data={collectionLd({ name: 'HVAC Calculators', description: DESC, path: '/tools', items: TOOLS.map((t) => ({ name: t.h1, path: `/tools/${t.slug}` })) })} />
      <Breadcrumbs crumbs={[{ name: 'Tools', path: '/tools' }]} />
      <h1 className="hub-title">HVAC Calculators &amp; Engineering Tools</h1>
      <p className="hub-intro">Each calculator runs in your browser, shows the formula it uses, lists its assumptions and limits, and walks through a worked example. The math is unit-tested against hand calculations and published reference values, so you can see exactly where a result comes from before you size equipment or ductwork with it.</p>
      <nav aria-label="Calculator groups" className="fmt-nav">
        {groups.map((g) => <a key={g.c.slug} href={`#tools-${g.c.slug}`}>{g.c.name} · {g.list.length}</a>)}
      </nav>
      {groups.map((g) => (
        <section key={g.c.slug} id={`tools-${g.c.slug}`}>
          <h2 className="hub-h2">{g.c.name}</h2>
          <div className="grid4">
            {g.list.map((t) => {
              const img = PAGE_IMAGES[`/tools/${t.slug}`];
              return (
                <Link key={t.slug} href={`/tools/${t.slug}`} className="card pcard">
                  {img && <img src={variant(img.src, 480)} width={480} height={270} alt={img.alt} loading="lazy" decoding="async" />}
                  <span className="pcard-body">
                    <span className="pcard-fmt">Calculator</span>
                    <span className="pcard-t">{t.h1}</span>
                    <span className="pcard-d">{t.description}</span>
                    <span style={{ fontFamily: "'Times New Roman', serif", fontSize: 16, color: 'var(--ink)', marginTop: 'auto', paddingTop: 4 }}>{t.formula[0]}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
