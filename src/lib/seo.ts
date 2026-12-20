import type { Metadata } from 'next';
import { INDEXABLE, SITE, absolute } from './site';

export function pageMeta(opts: { title: string; description: string; path: string; type?: 'website' | 'article'; noindex?: boolean; modified?: string }): Metadata {
  const url = absolute(opts.path);
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    robots: !INDEXABLE ? { index: false, follow: false } : opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: { type: opts.type ?? 'website', url, title: opts.title, description: opts.description, siteName: SITE.name, locale: 'en_US', ...(opts.modified ? { modifiedTime: opts.modified } : {}) },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description },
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
  logo: absolute('/logo.svg'),
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  potentialAction: { '@type': 'SearchAction', target: `${SITE.url}/search?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
});

export const articleLd = (a: { title: string; description: string; path: string; published: string; modified: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: a.title,
  description: a.description,
  mainEntityOfPage: absolute(a.path),
  datePublished: a.published,
  dateModified: a.modified,
  author: { '@type': 'Organization', name: `${SITE.name} Editorial Team`, url: absolute('/editorial-policy') },
  publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: absolute('/logo.svg') } },
  inLanguage: 'en-US',
});

/** Calculators are free browser tools: WebApplication, no ratings or offers invented. */
export const toolLd = (t: { title: string; description: string; path: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: t.title,
  description: t.description,
  url: absolute(t.path),
  applicationCategory: 'EngineeringApplication',
  operatingSystem: 'Any (web browser)',
  isAccessibleForFree: true,
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
