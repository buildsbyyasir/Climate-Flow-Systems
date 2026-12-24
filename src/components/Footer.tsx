import Link from 'next/link';
import { LogoMark } from './Logo';
import { CATEGORIES, NAV_LABEL, pagesIn, publishedPages } from '@/lib/site';
import { navLabel } from '@/lib/navLabel';
import { TOOLS } from '@/lib/calc/tools';

export function Footer() {
  const pub = publishedPages();
  const byVol = (a: { volume: number }, b: { volume: number }) => b.volume - a.volume;
  const comparisons = pub.filter((p) => p.format === 'Comparison').sort(byVol).slice(0, 5);
  const topics = CATEGORIES.filter((c) => pagesIn(c.slug).some((p) => p.published)).map((c) => ({ href: `/${c.slug}`, label: NAV_LABEL[c.slug] ?? c.name }));
  const guides = pub.filter((p) => p.format === 'Engineering Guide' || p.format === 'Educational Guide').sort(byVol).slice(0, 5);
  return (
    <footer className="footer">
      <div className="container">
        <div className="cols">
          <div>
            <span className="footer-brand"><LogoMark light size={44} uid="-footer" />CLIMATE FLOW<br />SYSTEMS</span>
            <p className="footer-about">Technical building-systems, HVAC, airflow and ventilation reference guides, calculators and engineering explanations.</p>
          </div>
          <FooterCol title="Topics" links={topics} />
          {comparisons.length > 0 && <FooterCol title="Comparisons" links={comparisons.map((p) => ({ href: p.url, label: navLabel(p.title) }))} />}
          <FooterCol title="Engineering Guides" links={guides.map((p) => ({ href: p.url, label: navLabel(p.title.split('?')[0]) }))} />
          <FooterCol title="Tools & Standards" links={[...TOOLS.slice(0, 4).map((t) => ({ href: `/tools/${t.slug}`, label: navLabel(t.title) })), { href: '/tools', label: 'All calculators' }, { href: '/resources', label: 'Engineering Library' }, { href: '/guides', label: 'All guides A–Z' }]} />
          <FooterCol title="About & Compliance" links={[
            { href: '/about', label: 'About Us' }, { href: '/editorial-policy', label: 'Editorial Policy & Methodology' },
            { href: '/advertising-disclosure', label: 'Advertising Disclosure' }, { href: '/privacy-policy', label: 'Privacy Policy' },
            { href: '/terms', label: 'Terms of Use' }, { href: '/disclaimer', label: 'Disclaimer' }, { href: '/contact', label: 'Contact & Feedback' },
          ]} />
        </div>
        <div className="legal">© {new Date().getFullYear()} ClimateFlowSystems.com. All rights reserved.</div>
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
