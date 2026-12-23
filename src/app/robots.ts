import type { MetadataRoute } from 'next';
import { INDEXABLE, absolute } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/search', '/admin'] }], sitemap: absolute('/sitemap.xml') };
}
