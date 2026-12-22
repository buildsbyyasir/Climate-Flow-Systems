import Link from 'next/link';

const POPULAR = [
  { href: '/heating-cooling/hvac-basics/what-is-hvac', label: 'What is HVAC?' },
  { href: '/tools/btu-calculator', label: 'BTU calculator' },
  { href: '/airflow-ducts/duct-design/what-is-cfm', label: 'What is CFM?' },
  { href: '/indoor-air-quality/air-filters/merv-ratings', label: 'MERV ratings explained' },
  { href: '/climate-moisture/humidity/ideal-indoor-humidity', label: 'Ideal indoor humidity' },
  { href: '/hvac-troubleshooting/ac-problems/ac-not-working', label: 'AC not working' },
];

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '64px 0 80px', maxWidth: 760 }}>
      <h1 className="hub-title">Page not found</h1>
      <p className="hub-intro">This address does not match a published page. Search the guides, or start from one of the most-read pages below.</p>
      <form action="/search" method="get" role="search" style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
        <label htmlFor="nf-q" className="sr-only">Search guides</label>
        <input id="nf-q" name="q" type="search" placeholder="Search guides, e.g. heat pump balance point" style={{ flex: 1, padding: '11px 14px', border: '1px solid var(--line)', borderRadius: 8, fontSize: 15, fontFamily: 'inherit' }} />
        <button className="btn" type="submit">Search</button>
      </form>
      <ul style={{ display: 'grid', gap: 8, paddingLeft: 18 }}>{POPULAR.map((p) => <li key={p.href}><Link href={p.href}>{p.label}</Link></li>)}</ul>
      <p style={{ marginTop: 24 }}>Or browse the <Link href="/tools">calculators</Link> and the <Link href="/resources">Engineering Library</Link>.</p>
    </div>
  );
}
