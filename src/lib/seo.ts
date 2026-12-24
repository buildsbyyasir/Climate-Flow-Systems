import type { Metadata } from 'next';
import { INDEXABLE, SITE, absolute } from './site';

/** Brand suffix is added only while the full title stays within about 65 characters, so search results do not cut it. */
const MAX_TITLE = 65;
export const titleFor = (t: string): Metadata['title'] => (`${t} | ${SITE.name}`.length <= MAX_TITLE ? t : { absolute: t });

export const DEFAULT_OG = { src: '/og/default.jpg', alt: `${SITE.name}: HVAC, airflow, ventilation and indoor air quality engineering guides`, width: 1200, height: 630 };

export function pageMeta(opts: { title: string; description: string; path: string; type?: 'website' | 'article'; noindex?: boolean; modified?: string; image?: { src: string; alt: string; width: number; height: number } }): Metadata {
  const url = absolute(opts.path);
  const img = opts.image ?? DEFAULT_OG;
  const images = [{ url: absolute(img.src), width: img.width, height: img.height, alt: img.alt }];
  return {
    title: titleFor(opts.title),
    description: opts.description,
    alternates: { canonical: url },
    robots: !INDEXABLE ? { index: false, follow: false } : opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: { type: opts.type ?? 'website', url, title: opts.title, description: opts.description, siteName: SITE.name, locale: 'en_US', images, ...(opts.modified ? { modifiedTime: opts.modified } : {}) },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: [{ url: absolute(img.src), alt: img.alt }] },
  };
}

export type Crumb = { name: string; path: string };

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absolute(c.path) })),
});

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  // A square raster logo: Google's logo guidelines ask for at least 112x112 px in a format Google Images indexes.
  logo: { '@type': 'ImageObject', url: absolute('/icon-512.png'), width: 512, height: 512 },
  description: SITE.description,
  slogan: SITE.tagline,
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  potentialAction: { '@type': 'SearchAction', target: `${SITE.url}/search?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
});

export const articleLd = (a: { title: string; short?: string; description: string; path: string; published: string; modified: string; image?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  // Google truncates long headlines; fall back to the shorter SEO title when the full title runs past 110 characters.
  headline: a.title.length <= 110 ? a.title : a.short && a.short.length <= 110 ? a.short : a.title.slice(0, a.title.lastIndexOf(' ', 107)).replace(/[,:;\s]+$/, '') + '…',
  description: a.description,
  ...(a.image ? { image: [absolute(a.image)] } : {}),
  mainEntityOfPage: absolute(a.path),
  datePublished: a.published,
  dateModified: a.modified,
  author: { '@type': 'Organization', name: `${SITE.name} Editorial Team`, url: absolute('/editorial-policy') },
  publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: absolute('/icon-512.png'), width: 512, height: 512 } },
  inLanguage: 'en-US',
});

/** Calculators are free browser tools: WebApplication, no ratings or offers invented. */
export const toolLd = (t: { title: string; description: string; path: string; reviewed?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: t.title,
  description: t.description,
  url: absolute(t.path),
  applicationCategory: 'EngineeringApplication',
  operatingSystem: 'Any (web browser)',
  isAccessibleForFree: true,
  ...(t.reviewed ? { dateModified: t.reviewed } : {}),
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/** Hub pages: a CollectionPage whose main entity is the ordered list of guides it links to. */
export const collectionLd = (c: { name: string; description: string; path: string; items: { name: string; path: string }[] }) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: c.name,
  description: c.description,
  url: absolute(c.path),
  isPartOf: { '@type': 'WebSite', name: SITE.name, url: SITE.url },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: c.items.length,
    itemListElement: c.items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absolute(it.path) })),
  },
});
