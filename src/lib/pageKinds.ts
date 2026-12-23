import { isPublished, category, subcategory, pagesIn } from '@/lib/site';

/** Index and policy pages that are real routes but not inventory pages. */
const STATIC_PAGES = new Set(['/', '/tools', '/resources', '/guides', '/about', '/contact', '/privacy-policy', '/terms', '/disclaimer', '/editorial-policy', '/advertising-disclosure', '/search']);

/** True for any real page on the site: content pages, category and section hubs, index and policy pages. */
export function isSitePage(path: string) {
  if (STATIC_PAGES.has(path) || isPublished(path)) return true;
  const [cat, sub, ...rest] = path.split('/').filter(Boolean);
  if (!cat || rest.length) return false;
  if (!sub) return Boolean(category(cat)) && pagesIn(cat).some((p) => p.published);
  return Boolean(subcategory(cat, sub)) && pagesIn(cat, sub).some((p) => p.published);
}

/** Public comments are open on every real page except search and contact, where a thread makes no sense. */
export const commentsOpen = (path: string) => isSitePage(path) && path !== '/search' && path !== '/contact';
