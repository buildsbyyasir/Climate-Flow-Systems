import Link from 'next/link';
import { CATEGORIES, NAV_LABEL, SITE, pagesIn, subcategoriesOf } from '@/lib/site';
import { TOOLS } from '@/lib/calc/tools';
import { LogoMark } from './Logo';
import { MainNav, type MenuData } from './MainNav';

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
          .sort((a, b) => Number(b.published) - Number(a.published) || b.volume - a.volume)
          .slice(0, 6)
          .map((p) => ({ title: p.title.split(':')[0], url: p.url, published: p.published })),
      })),
      feature: tool ? { title: tool.title.split(':')[0].split('(')[0].trim(), description: tool.description, href: `/tools/${tool.slug}` } : null,
    };
  });
}

export function Header() {
  return (
    <header>
      <a href="#main" className="skip">Skip to content</a>
      <div className="masthead">
        <div className="container">
          <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
            <LogoMark />
            <span>
              <span className="brand-name">{SITE.name}</span>
              <span className="brand-tag">{SITE.tagline}</span>
            </span>
          </Link>
          <form className="search" role="search" action="/search" method="get">
            <label htmlFor="q" className="sr-only">Search the site</label>
            <input id="q" name="q" type="search" placeholder="Search guides, tools, equipment, or topics..." />
            <button type="submit" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </button>
          </form>
          <nav className="utility" aria-label="Utility">
            <Link href="/resources">Engineering Library</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </div>
      <MainNav menu={menuData()} />
    </header>
  );
}
