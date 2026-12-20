import Link from 'next/link';
import { LogoMark } from './Logo';
import { publishedPages } from '@/lib/site';
import { TOOLS } from '@/lib/calc/tools';

export function Footer() {
  const pub = publishedPages();
  const comparisons = pub.filter((p) => p.format === 'Comparison').slice(0, 5);
  const guides = pub.filter((p) => p.format === 'Engineering Guide' || p.format === 'Educational Guide').slice(0, 5);
  return (
    <footer className="footer">
      <div className="container">
        <div className="cols">
          <div>
            <span style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff', fontWeight: 700, fontSize: 18, lineHeight: 1.15 }}><LogoMark light size={36} />CLIMATE FLOW<br />SYSTEMS</span>
            <p style={{ fontSize: 13, lineHeight: 1.6 }}>Technical building-systems, HVAC, airflow and ventilation reference guides, calculators and engineering explanations.</p>
          </div>
          {comparisons.length > 0 && <FooterCol title="Comparisons" links={comparisons.map((p) => ({ href: p.url, label: p.title.split(':')[0] }))} />}
          <FooterCol title="Engineering Guides" links={guides.map((p) => ({ href: p.url, label: p.title.split(':')[0].split('?')[0] }))} />
          <FooterCol title="Tools & Standards" links={[...TOOLS.slice(0, 4).map((t) => ({ href: `/tools/${t.slug}`, label: t.title.split(':')[0].split('(')[0].trim() })), { href: '/tools', label: 'All calculators' }]} />
          <FooterCol title="About & Compliance" links={[
            { href: '/about', label: 'About Us' }, { href: '/editorial-policy', label: 'Editorial Policy & Methodology' },
            { href: '/advertising-disclosure', label: 'Advertising Disclosure' }, { href: '/privacy-policy', label: 'Privacy Policy' },
            { href: '/terms', label: 'Terms of Use' }, { href: '/disclaimer', label: 'Disclaimer' }, { href: '/contact', label: 'Contact' },
          ]} />
        </div>
        <div className="legal">© {new Date().getFullYear()} ClimateFlowSystems.com. All rights reserved. Educational engineering information — not a substitute for a licensed professional.</div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2>{title}</h2>
      <ul>{links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
    </div>
  );
}
