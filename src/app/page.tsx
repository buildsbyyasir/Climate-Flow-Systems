import Link from 'next/link';
import { AdSlot } from '@/components/AdSlot';
import { ARTICLES } from '@/content/articles';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({ title: `${SITE.name} — HVAC, Airflow & Ventilation Engineering Guides`, description: SITE.description, path: '/' });

const FEATURED = '/airflow-ducts/static-pressure/external-static-pressure';
const TRENDING: { url: string; img: string; alt: string }[] = [
  { url: '/airflow-ducts/static-pressure/external-static-pressure', img: '/img/thumb-manometer.svg', alt: 'Manometer connected to test ports on an air handler' },
  { url: '/airflow-ducts/duct-design/cfm-per-ton', img: '/img/thumb-grille.svg', alt: 'Return grille with airflow arrows' },
  { url: '/ventilation/erv-hrv/erv-vs-hrv', img: '/img/thumb-fresh-air.svg', alt: 'Ventilator supplying continuous fresh air' },
];
const COMPARE = [
  { href: '/ventilation/erv-hrv/erv-vs-hrv', img: '/img/card-erv-hrv.svg', imgAlt: 'Ventilator core with outdoor and stale airstreams crossing without mixing', title: 'ERV vs. HRV: Sensible vs. Latent Performance', tag: 'Climate-Zone Guide', text: 'Sensible vs. total heat recovery, ASHRAE 62.2 airflow, winter humidity, and frost control compared by US climate.' },
  { href: '/indoor-air-quality/air-filters/merv-ratings', img: '/img/card-merv.svg', imgAlt: 'MERV 8, 11 and 13 filters with increasing pleat density and their capture of fine particles', title: 'MERV 8 vs. 11 vs. 13: Filtration vs. Static Pressure', tag: 'Airflow & IAQ', text: 'Particle capture by size range, how filter depth changes resistance, and checking your blower can handle an upgrade.' },
  { href: '/heating-cooling/hvac-basics/efficiency-ratings', img: '/img/card-heatpump-furnace.svg', imgAlt: 'Air-source heat pump at COP 3 beside a 95 percent AFUE gas furnace', title: 'SEER2, HSPF2 & AFUE: Comparing Heat Pumps and Furnaces', tag: 'Operating Cost Study', text: 'What each rating measures, the 2023 test change, and cost-per-MMBtu math using your own utility rates.' },
];

export default function Home() {
  const f = ARTICLES[FEATURED];
  return (
    <>
      <section className="container" style={{ padding: '48px 32px 56px', display: 'flex', flexWrap: 'wrap', gap: 48 }}>
        <div style={{ flex: '999 1 620px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
          <span className="pill">★ Featured Engineering Guide</span>
          <h1 style={{ margin: 0, fontSize: 'clamp(30px, 4vw, 40px)', letterSpacing: -0.5 }}>{f.title}</h1>
          <p style={{ margin: 0, fontSize: 18, color: '#374151', lineHeight: 1.55 }}>{f.intro}</p>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>By the ClimateFlowSystems Editorial Team · References: ACCA Manual D, ASHRAE Handbook · Updated December 2026</p>
          <img className="illus-hero" src="/img/hero-airflow.svg" width={1240} height={452} alt="Cutaway of a house: a basement air handler feeds a supply trunk that branches up to four floor registers with their airflow in CFM, a return grille carries air back, and the two static pressure test ports are marked" />
          <Link className="btn" href={FEATURED}>Read the Full Guide →</Link>
        </div>
        <aside style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }} aria-labelledby="trending">
          <h2 id="trending" style={{ margin: 0, fontSize: 13, letterSpacing: 0.8, textTransform: 'uppercase', color: 'var(--muted)' }}>Trending Engineering Analyses</h2>
          {TRENDING.map((t) => (
            <Link key={t.url} href={t.url} className="card" style={{ padding: 14, color: 'var(--ink)', display: 'flex', gap: 14, alignItems: 'center' }}>
              <img className="illus-thumb" src={t.img} width={96} height={65} alt={t.alt} />
              <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontWeight: 600, lineHeight: 1.35, fontSize: 15 }}>{ARTICLES[t.url].title}</span>
                <span style={{ fontSize: 12, color: 'var(--muted)' }}>{ARTICLES[t.url].readMin} min read</span>
              </span>
            </Link>
          ))}
          <AdSlot variant="sidebar" />
        </aside>
      </section>

      <section className="band"><div className="container section">
        <h2>Head-to-Head Engineering Comparisons</h2>
        <p className="lede">Side-by-side technical comparisons of residential climate, airflow, and ventilation systems.</p>
        <div className="grid3">
          {COMPARE.map((c) => (
            <article key={c.href} className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <img className="illus-card" src={c.img} width={560} height={300} alt={c.imgAlt} />
              <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
              <h3 style={{ margin: 0, fontSize: 19 }}>{c.title}</h3>
              <span className="pill" style={{ fontSize: 12, padding: '4px 10px' }}>{c.tag}</span>
              <p style={{ margin: 0, fontSize: 14, color: '#374151', lineHeight: 1.55 }}>{c.text}</p>
              <Link href={c.href} style={{ fontWeight: 600, fontSize: 14 }}>Read Comparison →</Link>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="container section">
        <h2>HVAC Filter Efficiency Matrix</h2>
        <p className="lede">Minimum particle-capture efficiency by filter class, per ASHRAE Standard 52.2, with practical airflow notes.</p>
        <div className="table-wrap"><table style={{ minWidth: 760 }}>
          <caption>Pressure drop depends on face velocity, depth and media; use the manufacturer’s rated resistance for your filter size.</caption>
          <thead><tr><th scope="col">Filter rating</th><th scope="col">0.3–1.0 µm</th><th scope="col">1.0–3.0 µm</th><th scope="col">3.0–10 µm</th><th scope="col">Standard</th><th scope="col">Typical application</th></tr></thead>
          <tbody>
            <tr><th scope="row">MERV 8</th><td>—</td><td>≥ 20%</td><td>≥ 70%</td><td>ASHRAE 52.2</td><td>Standard residential equipment protection</td></tr>
            <tr><th scope="row">MERV 11</th><td>≥ 20%</td><td>≥ 65%</td><td>≥ 85%</td><td>ASHRAE 52.2</td><td>Pet dander and dust; check blower static</td></tr>
            <tr><th scope="row">MERV 13</th><td>≥ 50%</td><td>≥ 85%</td><td>≥ 90%</td><td>ASHRAE 52.2</td><td>Smoke and fine particles; prefer 4–5 in. media</td></tr>
            <tr><th scope="row">HEPA</th><td colSpan={3}>≥ 99.97% at 0.3 µm</td><td>DOE-STD-3020</td><td>Portable or dedicated bypass units</td></tr>
          </tbody>
        </table></div>
      </section>

      <section className="container" style={{ paddingBottom: 64 }}>
        <h2 style={{ fontSize: 28, margin: '0 0 8px' }}>Manual Calculation Walkthroughs</h2>
        <p className="lede">Step-by-step engineering methods for sizing building systems, each with a working calculator.</p>
        <div className="grid3">
          {[
            { href: '/tools/cfm-calculator', t: 'Room Airflow & CFM Sizing', f: 'CFM = (Volume × ACH) ÷ 60', d: 'Required room airflow from floor area, ceiling height and air changes per hour, or from sensible load.' },
            { href: '/tools/static-pressure-calculator', t: 'Duct Sizing & Total Effective Length (TEL)', f: 'Friction Rate = (ASP × 100) ÷ TEL', d: 'Available static pressure and the friction rate for sizing round and rectangular ducts (ACCA Manual D).' },
            { href: '/tools/dehumidifier-size-calculator', t: 'Dehumidifier Pint Capacity Sizing', f: 'lb/h = 4.5 × CFM × ΔW ÷ 7,000', d: 'Moisture load from outdoor-air flow and humidity-ratio difference, converted to pints per day.' },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14, color: 'var(--text)' }}>
              <h3 style={{ margin: 0, fontSize: 18 }}>{c.t}</h3>
              <span style={{ fontFamily: "'Times New Roman', serif", fontSize: 22, color: 'var(--ink)' }}>{c.f}</span>
              <span style={{ fontSize: 14, lineHeight: 1.55, color: '#374151' }}>{c.d}</span>
              <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--teal)' }}>Open Calculator →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
