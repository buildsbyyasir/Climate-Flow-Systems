import type { MetadataRoute } from 'next';
import { CATEGORIES, absolute, pagesIn, publishedPages, subcategoriesOf } from '@/lib/site';
import { LEGAL } from '@/content/legal';

/** Only published content and hubs that contain published pages are listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-12-20');
  const hubs = CATEGORIES.flatMap((c) => [
    ...(pagesIn(c.slug).some((p) => p.published) ? [`/${c.slug}`] : []),
    ...subcategoriesOf(c.slug).filter((s) => pagesIn(c.slug, s.slug).some((p) => p.published)).map((s) => `/${c.slug}/${s.slug}`),
  ]);
  const urls = ['/', '/tools', '/resources', ...hubs, ...publishedPages().map((p) => p.url), ...Object.keys(LEGAL).map((k) => `/${k}`)];
  return [...new Set(urls)].map((u) => ({ url: absolute(u), lastModified: now }));
}
