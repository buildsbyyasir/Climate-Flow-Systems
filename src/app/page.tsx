import Link from 'next/link';
import { AdSlot } from '@/components/AdSlot';
import { ARTICLES } from '@/content/articles';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({ title: `${SITE.name} — HVAC, Airflow & Ventilation Engineering Guides`, description: SITE.description, path: '/' });

/*
 * Layout follows the supplied homepage reference section by section.
 * Photos in /img/photos are original images generated for this site (FLUX 3.1 via Vercel AI Gateway)
 * and are labelled as illustrative; none is presented as a field or test photograph.
 */
const FEATURED = {
  url: '/airflow-ducts/duct-design/what-is-cfm',
  img: '/img/photos/hero-airflow-measurement.webp',
  alt: 'Illustrative photo: a technician on a stepladder measures a ceiling supply register’s airflow with a capture hood and handheld meter',
  summary: 'Learn what cubic feet per minute measures, how much airflow each room and each ton of cooling needs, and how technicians verify register CFM with a capture hood.',
};
const TRENDING = [
  { url: '/airflow-ducts/static-pressure/external-static-pressure', img: '/img/photos/thumb-static-pressure.webp', alt: 'Digital manometer with tubes connected to test ports on an air handler' },
  { url: '/airflow-ducts/duct-design/cfm-per-ton', img: '/img/photos/thumb-return-grille.webp', alt: 'Technician holding a vane anemometer at a wall return grille' },
  { url: '/ventilation/erv-hrv/erv-vs-hrv', img: '/img/photos/thumb-erv-ducts.webp', alt: 'Energy recovery ventilator with insulated duct connections' },
];
const COMPARE = [
  { href: '/ventilation/erv-hrv/erv-vs-hrv', img: '/img/photos/card-erv-basement.webp', alt: 'Illustrative photo: energy recovery ventilator suspended from basement joists with four insulated flexible ducts', title: 'ERV vs. HRV: Sensible vs. Latent Performance', tag: 'Climate-Zone Guide', text: 'Sensible vs. total heat recovery, ASHRAE 62.2 airflow, winter humidity, and frost control compared across US climates.' },
  { href: '/indoor-air-quality/air-filters/merv-8-vs-11-vs-13', img: '/img/photos/card-merv-filters.webp', alt: 'Illustrative photo: three pleated HVAC filters standing side by side', title: 'MERV 8 vs. 11 vs. 13: Filtration vs. Static Pressure', tag: 'Airflow & IAQ', text: 'Particle capture by size range, how filter depth changes pressure drop, and how to check whether your blower can handle MERV 13.' },
  { href: '/heating-cooling/hvac-basics/efficiency-ratings', img: '/img/photos/card-heatpump-furnace.webp', alt: 'Illustrative photo: an outdoor heat pump unit beside a house, and a gas furnace with PVC vent pipes in a basement', title: 'Inverter Heat Pump vs. Gas Furnace Efficiency', tag: 'Operating Cost Study', text: 'Seasonal COP, SEER2, HSPF2 and AFUE explained, with cost-per-MMBtu math using your own utility rates.' },
];
const WALKTHROUGHS = [
  { href: '/tools/cfm-calculator', t: 'Room Airflow & CFM Sizing', lhs: 'CFM', num: 'Volume × ACH', den: '60', d: 'Step-by-step calculation of required room airflow from floor area, ceiling height and air changes per hour, or from the room’s sensible load.' },
  { href: '/tools/static-pressure-calculator', t: 'Duct Sizing & Total Effective Length (TEL)', lhs: 'Friction Rate', num: 'ASP × 100', den: 'TEL', d: 'Available static pressure after coil, filter and grille losses, divided over the equivalent length of fittings and straight runs (ACCA Manual D).' },
  { href: '/tools/dehumidifier-size-calculator', t: 'Dehumidifier Pint Capacity Sizing', lhs: 'lb/h', num: '4.5 × CFM × ΔW', den: '7,000', d: 'Moisture load from outdoor-air flow and the humidity-ratio difference in grains, converted to the pints per day a dehumidifier must remove.' },
];

export default function Home() {
  const f = ARTICLES[FEATURED.url];
  return (
    <>
      <div className="home-top">
        <section className="container home-hero">
          <div className="feat">
            <span className="pill caps">★ Featured Engineering Guide</span>
            <h1>{f.title}</h1>
            <p className="lede-lg">{f.description}</p>
            <p className="byline">By the ClimateFlowSystems Editorial Team · References: ASHRAE Handbook, ACCA Manual D · Updated {new Date(f.modified).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
            <img className="photo photo-hero" src={FEATURED.img} width={1536} height={539} alt={FEATURED.alt} fetchPriority="high" />
            <p className="summary">{FEATURED.summary}</p>
            <Link className="btn" href={FEATURED.url}>Read the Full Engineering Guide →</Link>
          </div>
          <aside className="trend" aria-labelledby="trending">
            <h2 id="trending">Trending Engineering Analyses</h2>
            <div className="trend-list">
              {TRENDING.map((t) => (
                <Link key={t.url} href={t.url} className="card trend-card">
                  <img src={t.img} width={320} height={200} alt={t.alt} loading="lazy" />
                  <span>
                    <span className="t">{ARTICLES[t.url].title}</span>
                    <span className="m">{ARTICLES[t.url].readMin} min read</span>
                  </span>
                </Link>
              ))}
            </div>
            <AdSlot variant="sidebar" />
          </aside>
        </section>
      </div>

      <section className="cmp"><div className="container section">
        <h2>Head-to-Head Engineering Comparisons</h2>
        <p className="lede">Data-backed, side-by-side technical comparisons of residential climate, airflow, and ventilation systems.</p>
        <div className="grid3">
          {COMPARE.map((c) => (
            <article key={c.href} className="card cmp-card">
              <img src={c.img} width={960} height={480} alt={c.alt} loading="lazy" />
              <div className="body">
                <h3>{c.title}</h3>
                <span className="pill">{c.tag}</span>
                <p>{c.text}</p>
                <Link className="more" href={c.href}>Read Comparison →</Link>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="matrix"><div className="container section">
        <h2>HVAC Filter Particle Capture Matrix</h2>
        <p className="lede">Minimum particle-capture efficiency by filter class under ANSI/ASHRAE Standard 52.2, with practical airflow notes.</p>
        <div className="table-wrap"><table style={{ minWidth: 760 }}>
          <caption>Pressure drop depends on face velocity, filter depth and media; use the manufacturer’s rated resistance at your airflow.</caption>
          <thead><tr><th scope="col">Filter Rating</th><th scope="col">Capture 0.3–1.0 µm</th><th scope="col">Capture 1.0–3.0 µm</th><th scope="col">Capture 3.0–10 µm</th><th scope="col">ASHRAE Standard</th><th scope="col">Optimal Application</th></tr></thead>
          <tbody>
            <tr><th scope="row">MERV 8</th><td>No requirement</td><td>≥ 20%</td><td>≥ 70%</td><td>ASHRAE 52.2</td><td>Standard equipment protection; high airflow</td></tr>
            <tr><th scope="row">MERV 11</th><td>≥ 20%</td><td>≥ 65%</td><td>≥ 85%</td><td>ASHRAE 52.2</td><td>Pet dander and finer dust; check blower static</td></tr>
            <tr><th scope="row">MERV 13</th><td>≥ 50%</td><td>≥ 85%</td><td>≥ 90%</td><td>ASHRAE 52.2</td><td>Smoke and fine particles; prefer 4–5 in. media</td></tr>
            <tr><th scope="row">HEPA</th><td colSpan={3}>≥ 99.97% at 0.3 µm (most-penetrating size)</td><td className="nw">DOE-STD-3020</td><td>Portable units or dedicated bypass filtration</td></tr>
          </tbody>
        </table></div>
      </div></section>

      <section className="container section">
        <h2>Manual Calculation Walkthroughs</h2>
        <p className="lede">Step-by-step engineering methods and sizing equations for building systems, each with a working calculator.</p>
        <div className="grid3">
          {WALKTHROUGHS.map((c) => (
            <Link key={c.href} href={c.href} className="card calc-card">
              <h3>{c.t}</h3>
              <span className="math" role="img" aria-label={`${c.lhs} equals ${c.num} divided by ${c.den}`}>
                <span>{c.lhs}</span><span>=</span>
                <span className="frac"><span>{c.num}</span><span>{c.den}</span></span>
              </span>
              <p>{c.d}</p>
              <span className="more">Open Calculator →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
