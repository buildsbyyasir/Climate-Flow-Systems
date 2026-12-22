import Link from 'next/link';
import { CATEGORIES, NAV_LABEL, SITE, pagesIn, subcategoriesOf } from '@/lib/site';
import { TOOLS } from '@/lib/calc/tools';
import { CATEGORY_META } from '@/lib/categoryMeta';
import { LogoMark } from './Logo';
import { MainNav, type MenuData } from './MainNav';
import { navLabel } from '@/lib/navLabel';

/** Builds mega-menu data on the server from the keyword-derived taxonomy. */
function menuData(): MenuData {
  return CATEGORIES.map((c) => {
    const tool = TOOLS.find((t) => t.category === c.slug);
    return {
      slug: c.slug,
      label: NAV_LABEL[c.slug] ?? c.name,
      name: c.name,
      groups: subcategoriesOf(c.slug).map((s) => ({
        slug: s.slug,
        name: s.name,
        links: pagesIn(c.slug, s.slug)
          .filter((p) => p.published)
          .sort((a, b) => b.volume - a.volume)
          .slice(0, 5)
          .map((p) => ({ title: navLabel(p.title), url: p.url, published: true })),
      })),
      icon: CATEGORY_META[c.slug]?.icon ?? [],
      blurb: CATEGORY_META[c.slug]?.blurb ?? '',
      feature: tool ? { title: navLabel(tool.title), description: tool.description, href: `/tools/${tool.slug}` } : null,
    };
  });
}

/** Secondary destinations, repeated inside the mobile menu where the utility bar is hidden. */
const UTILITY_LINKS = [
  { href: '/resources', label: 'Engineering Library' },
  { href: '/tools', label: 'Calculators' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/guides', label: 'All guides A–Z' },
  { href: '/search', label: 'Search' },
];

export function Header() {
  return (
    <>
    <header id="top">
      <a href="#main" className="skip">Skip to content</a>
      <div className="masthead">
        <div className="container">
          <Link href="/" className="brand">
            <LogoMark />
            <span>
              <span className="brand-name">{SITE.name}</span>
              <span className="brand-tag">{SITE.tagline}</span>
            </span>
          </Link>
          <form className="search" role="search" action="/search" method="get">
            <label htmlFor="q" className="sr-only">Search the site</label>
            <input id="q" name="q" type="search" placeholder="Search guides, tools and topics" />
            <button type="submit" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </button>
          </form>
          <nav className="utility" aria-label="Utility">
            <Link href="/resources">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5Z" /><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3" /><path d="M9 7h6" /></svg>
              Engineering Library
            </Link>
            <Link href="/tools">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2" strokeLinecap="round" /></svg>
              Calculators
            </Link>
            <Link href="/about">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v6" strokeLinecap="round" /><circle cx="12" cy="7.6" r="0.6" fill="currentColor" /></svg>
              About
            </Link>
            <Link href="/contact">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6 8.5 7 8.5-7" /></svg>
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
    {/* Outside <header> so it can stay pinned while the page scrolls. */}
    <MainNav menu={menuData()} links={UTILITY_LINKS} />
    </>
  );
}
