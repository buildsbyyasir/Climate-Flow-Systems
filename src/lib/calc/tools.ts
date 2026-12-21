import { TOOL_GUIDES } from '@/content/tool-guides';
import { CALC_TOOLS, type Tool } from './catalog';

export type { Input, Values, Result, Tool } from './catalog';
export { defaults } from './catalog';

/** Same text written with different dash spacing counts as one reference. */
const refKey = (r: string) => r.toLowerCase().replace(/\s*[—–-]\s*/g, '-').replace(/\s+/g, ' ').trim();
const uniqueRefs = (refs: string[]) => refs.filter((r, i) => refs.findIndex((x) => refKey(x) === refKey(r)) === i);

/** Full calculator pages: definitions plus the long-form guide, takeaways and FAQs (server use). */
export const TOOLS: Tool[] = CALC_TOOLS.map((t) => {
  const g = TOOL_GUIDES[t.slug];
  return g ? { ...t, keyPoints: g.keyPoints, guide: [...(t.guide ?? []), ...g.guide], faqs: [...(t.faqs ?? []), ...g.faqs], references: uniqueRefs([...t.references, ...g.references]) } : t;
});
export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
