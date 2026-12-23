import type { MetadataRoute } from 'next';
import { CATEGORIES, absolute, pagesIn, publishedPages, subcategoriesOf } from '@/lib/site';
import { BASE_DATE, lastModified } from '@/lib/summary';
import { LEGAL, LEGAL_MODIFIED } from '@/content/legal';

/** Only published content and hubs that contain published pages are listed, each with its own last-updated date. */
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = (urls: string[]) => urls.map(lastModified).sort().pop() ?? BASE_DATE;
  const entries = new Map<string, string>();
  const all = publishedPages().map((p) => p.url);
  entries.set('/', latest(all));
  entries.set('/tools', latest(all.filter((u) => u.startsWith('/tools/'))));
  entries.set('/resources', latest(all.filter((u) => u.startsWith('/resources/'))));
  entries.set('/guides', latest(all));
  for (const c of CATEGORIES) {
    const inCat = pagesIn(c.slug).filter((p) => p.published).map((p) => p.url);
    if (inCat.length) entries.set(`/${c.slug}`, latest(inCat));
    for (const s of subcategoriesOf(c.slug)) {
      const inSub = pagesIn(c.slug, s.slug).filter((p) => p.published).map((p) => p.url);
      if (inSub.length) entries.set(`/${c.slug}/${s.slug}`, latest(inSub));
    }
  }
  for (const u of all) entries.set(u, lastModified(u));
  for (const k of Object.keys(LEGAL)) entries.set(`/${k}`, LEGAL_MODIFIED[k] ?? BASE_DATE);
  return [...entries].map(([u, d]) => ({ url: absolute(u), lastModified: new Date(`${d}T00:00:00Z`) }));
}
