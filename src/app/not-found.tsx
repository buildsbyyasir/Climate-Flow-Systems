import Link from 'next/link';
import { PageCard } from '@/components/PageCard';

const POPULAR = [
  '/heating-cooling/hvac-basics/what-is-hvac',
  '/tools/btu-calculator',
  '/airflow-ducts/duct-design/what-is-cfm',
  '/indoor-air-quality/air-filters/merv-ratings',
  '/climate-moisture/humidity/ideal-indoor-humidity',
  '/hvac-troubleshooting/ac-problems/ac-not-working',
];

export default function NotFound() {
  return (
    <div className="container" style={{ paddingTop: 56, paddingBottom: 72 }}>
      <div style={{ maxWidth: 760 }}>
        <h1 className="hub-title">Page not found</h1>
        <p className="hub-intro">This address does not match a published page. It may have moved, or the link may have a typo. Search the guides, or start from one of the most-read pages below.</p>
        <form action="/search" method="get" role="search" className="search-big">
          <label htmlFor="nf-q" className="sr-only">Search guides</label>
          <input id="nf-q" name="q" type="search" placeholder="Search guides, e.g. heat pump balance point" />
          <button className="btn" type="submit">Search</button>
        </form>
      </div>
      <h2 className="hub-h2">Most-read pages</h2>
      <div className="grid3">{POPULAR.map((u) => <PageCard key={u} url={u} />)}</div>
      <p style={{ marginTop: 28 }}>Or browse <Link href="/guides">every guide A–Z</Link>, the <Link href="/tools">calculators</Link> and the <Link href="/resources">Engineering Library</Link>.</p>
    </div>
  );
}
