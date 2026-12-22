import { ARTICLES } from '@/content/articles';
import { RESOURCE_ARTICLES } from '@/content/resource-articles';
import { PAGE_IMAGES, type PageImage } from '@/content/images';
import { TOOLS } from '@/lib/calc/tools';
import { pageByUrl } from './site';

/** Site launch content date, used where a page carries no date of its own (calculators). */
export const BASE_DATE = '2026-12-20';

export type Summary = { url: string; title: string; description: string; format: string; readMin?: number; img?: PageImage; modified: string; published: string };

/** Card data for any published page: title, description, format, read time, hero image and last update. */
export function summary(url: string): Summary | null {
  const a = ARTICLES[url] ?? RESOURCE_ARTICLES[url];
  const p = pageByUrl(url);
  if (a) return { url, title: a.title, description: a.description, format: p?.format ?? a.badge, readMin: a.readMin, img: PAGE_IMAGES[url], modified: a.modified, published: a.published };
  const t = url.startsWith('/tools/') ? TOOLS.find((x) => `/tools/${x.slug}` === url) : undefined;
  if (t) return { url, title: t.h1, description: t.description, format: 'Calculator', img: PAGE_IMAGES[url], modified: BASE_DATE, published: BASE_DATE };
  return null;
}

export const lastModified = (url: string) => summary(url)?.modified ?? BASE_DATE;

/** Smaller copies of each hero image (public/img/pages/w480 and w800) for cards and phone screens. */
export const variant = (src: string, w: 480 | 800) => src.replace('/img/pages/', `/img/pages/w${w}/`);
