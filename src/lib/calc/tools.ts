import { TOOL_GUIDES } from '@/content/tool-guides';
import { TOOL_EXTRAS } from '@/content/tool-extras';
import { CALC_TOOLS, defaults, resultLines, showWhen, type Tool } from './catalog';

export type { Input, Values, Result, Tool } from './catalog';
export { defaults } from './catalog';

/** Same text written with different dash spacing counts as one reference. */
const refKey = (r: string) => r.toLowerCase().replace(/\s*[—–-]\s*/g, '-').replace(/\s+/g, ' ').trim();
const uniqueRefs = (refs: string[]) => refs.filter((r, i) => refs.findIndex((x) => refKey(x) === refKey(r)) === i);
const uniqueLinks = (links: { href: string; label: string }[]) => links.filter((l, i) => links.findIndex((x) => x.href === l.href) === i);

const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const join = (word: string) => (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${word} ${xs[xs.length - 1]}`);
const list = join('and');
const or = join('or');

/** "How to use this calculator" steps, written from the tool's own inputs so they always match the form. */
export function usageSteps(t: Tool): string[] {
  const steps: string[] = [];
  for (const i of t.inputs) {
    if (i.kind !== 'select') continue;
    const labels = i.options.map((o) => o.label);
    const opts = labels.some((l) => l.includes(',')) ? labels.join('; ') : or(labels);
    steps.push(`Choose the ${i.label === 'Convert' ? 'conversion' : lc(i.label)}: ${opts}.`);
  }
  const nums = t.inputs.filter((i) => i.kind === 'number');
  const name = (i: (typeof nums)[number]) => `${lc(i.label)}${'unit' in i && i.unit && i.unit !== '×' && i.unit !== '0–1' ? ` (${i.unit})` : ''}`;
  // Fields that belong to one choice of a dropdown are grouped under that choice.
  const groups = new Map<string, typeof nums>();
  for (const i of nums) {
    const rule = showWhen(i.help);
    const key = rule ? `${rule[0]}=${rule[1]}` : '';
    groups.set(key, [...(groups.get(key) ?? []), i]);
  }
  for (const [key, list_] of groups) {
    const [id, value] = key.split('=');
    const sel = t.inputs.find((x) => x.id === id);
    const choice = sel && sel.kind === 'select' ? sel.options.find((o) => o.value === value)?.label : undefined;
    for (let k = 0; k < list_.length; k += 4) {
      const fields = list_.slice(k, k + 4).map(name);
      steps.push(choice ? `If you chose ${lc(choice)}, enter the ${list(fields)}.` : `Enter the ${list(fields)}.`);
    }
  }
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
