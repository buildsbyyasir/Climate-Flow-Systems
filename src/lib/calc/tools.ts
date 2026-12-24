import { TOOL_GUIDES } from '@/content/tool-guides';
import { TOOL_EXTRAS } from '@/content/tool-extras';
import { CALC_TOOLS, defaults, resultLines, type Tool } from './catalog';

export type { Input, Values, Result, Tool } from './catalog';
export { defaults } from './catalog';

/** Same text written with different dash spacing counts as one reference. */
const refKey = (r: string) => r.toLowerCase().replace(/\s*[—–-]\s*/g, '-').replace(/\s+/g, ' ').trim();
const uniqueRefs = (refs: string[]) => refs.filter((r, i) => refs.findIndex((x) => refKey(x) === refKey(r)) === i);
const uniqueLinks = (links: { href: string; label: string }[]) => links.filter((l, i) => links.findIndex((x) => x.href === l.href) === i);

const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const list = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/** "How to use this calculator" steps, written from the tool's own inputs so they always match the form. */
export function usageSteps(t: Tool): string[] {
  const steps: string[] = [];
  for (const i of t.inputs) if (i.kind === 'select') steps.push(`Choose the ${lc(i.label)}: ${list(i.options.map((o) => o.label))}.`);
  const nums = t.inputs.filter((i) => i.kind === 'number');
  const name = (i: (typeof nums)[number]) => `${lc(i.label)}${'unit' in i && i.unit && i.unit !== '×' && i.unit !== '0–1' ? ` (${i.unit})` : ''}`;
  for (let k = 0; k < nums.length; k += 4) steps.push(`Enter the ${list(nums.slice(k, k + 4).map(name))}.${k === 0 && t.inputs.some((i) => i.kind === 'select') ? ' Fields that do not apply to your choice are hidden.' : ''}`);
  for (const i of t.inputs) if (i.kind === 'checkbox') steps.push(`Tick “${i.label}” if it applies.`);
  const r = t.compute(defaults(t));
  steps.push(`Read the ${'error' in r ? 'result' : lc(r.primary.label)} in the results panel. It updates as you type, and the lines under it break the answer down. A red message under a field means the value cannot be used.`);
  steps.push('Use Copy results, Print or Download PDF to keep a record of the inputs and results. Reset puts the starting values back.');
  return steps;
}

/** Full calculator pages: definitions plus the long-form guide, takeaways, FAQs and page extras (server use). */
export const TOOLS: Tool[] = CALC_TOOLS.map((base) => {
  const g = TOOL_GUIDES[base.slug];
  const t: Tool = g ? { ...base, keyPoints: g.keyPoints, guide: [...(base.guide ?? []), ...g.guide], faqs: [...(base.faqs ?? []), ...g.faqs], references: uniqueRefs([...base.references, ...g.references]) } : base;
  const x = TOOL_EXTRAS[t.slug];
  if (!x) return t;
  const examples = x.examples.map((e) => {
    const values = { ...defaults(t), ...e.values };
    const result = t.compute(values);
    return { title: e.title, scenario: e.scenario, values, inputs: resultLines(t, values, result).inputs, result };
  });
  return {
    ...t, where: x.where, handSteps: x.handSteps, limitations: x.limitations, reviewed: x.reviewed, examples, steps: usageSteps(t),
    related: uniqueLinks([...t.related, ...(x.related ?? [])]), references: uniqueRefs([...t.references, ...(x.references ?? [])]),
  };
});
export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
