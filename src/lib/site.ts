import taxonomy from '@/data/inventory.json';
import pages1 from '@/data/pages-1.json';
import pages2 from '@/data/pages-2.json';
import pages3 from '@/data/pages-3.json';
import pages4 from '@/data/pages-4.json';
import pages5 from '@/data/pages-5.json';

/** The page inventory is split across several files only to keep each under upload size limits. pages-4 holds the second keyword plan (batches 21–28); pages-5 holds the December 2026 keyword plan (batch 41 on). */
const inventory = { ...taxonomy, pages: [...pages1, ...pages2, ...pages3, ...pages4, ...pages5] };
import { ARTICLES } from '@/content/articles';
import { RESOURCES } from '@/content/resources';
import { RESOURCE_ARTICLES } from '@/content/resource-articles';
import { TOOLS } from '@/lib/calc/tools';

export const SITE = {
  name: 'ClimateFlowSystems',
  domain: 'climateflowsystems.com',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://climateflowsystems.com').replace(/\/$/, ''),
  tagline: 'Engineering Knowledge for Climate, Airflow & Flow Systems',
  description: 'Engineering guides, calculators and technical references for HVAC, airflow, ventilation, indoor air quality and moisture control.',
};

export type Category = { slug: string; name: string };
export type Subcategory = { slug: string; name: string };
export type PlannedPage = (typeof inventory.pages)[number];

/** Short labels used in the main navigation bar (the reference design's wording). */
export const NAV_LABEL: Record<string, string> = {
  'indoor-air-quality': 'Indoor Air Quality',
  'heating-cooling': 'Heating & Cooling',
  'hvac-troubleshooting': 'HVAC Repair & Maintenance',
  'climate-moisture': 'Climate & Moisture',
  'hvac-equipment': 'Equipment & Components',
  'airflow-ducts': 'Airflow & Duct Systems',
  ventilation: 'Ventilation Systems',
};

export const CATEGORIES: Category[] = inventory.categories;

/** The eight content formats every category carries (cost guides are a ninth, supporting format). */
export const FORMATS = ['Calculator', 'Educational Guide', 'Engineering Guide', 'Troubleshooting Guide', 'Equipment Review', 'Comparison', 'Installation & Maintenance', 'Technical Resource', 'Cost Guide'] as const;
export const subcategoriesOf = (cat: string): Subcategory[] => (inventory.subcategories as Record<string, Subcategory[]>)[cat] ?? [];
export const category = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const subcategory = (cat: string, sub: string) => subcategoriesOf(cat).find((s) => s.slug === sub);

/** A page is published only when real content exists for its URL. Planned pages are never routed or indexed. */
const contentUrls = new Set<string>([
  ...Object.keys(ARTICLES),
  ...TOOLS.map((t) => `/tools/${t.slug}`),
  ...Object.keys(RESOURCES),
  ...Object.keys(RESOURCE_ARTICLES),
]);
export const isPublished = (url: string) => contentUrls.has(url);

export const PAGES = inventory.pages.map((p) => ({ ...p, published: isPublished(p.url) }));
export const pagesIn = (cat: string, sub?: string) => PAGES.filter((p) => p.category === cat && (!sub || p.subcategory === sub));
export const pageByUrl = (url: string) => PAGES.find((p) => p.url === url);
export const publishedPages = () => PAGES.filter((p) => p.published);

/** Indexing stays off until the site is live on its own domain (set ALLOW_INDEXING=1 in Vercel production then). */
export const INDEXABLE = process.env.ALLOW_INDEXING === '1';

export const absolute = (path: string) => `${SITE.url}${path === '/' ? '' : path}`;
