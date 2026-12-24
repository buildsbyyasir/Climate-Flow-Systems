import type { Article, Block } from '@/content/types';

const w = (s: string | undefined) => (s ? s.split(/\s+/).filter(Boolean).length : 0);

/** Visible words in an article: intro, body blocks, tables, diagrams' text and FAQs. */
export function wordCount(a: Article): number {
  return w(a.title) + w(a.intro) + blockWords(a.blocks) + a.faqs.reduce((s, f) => s + w(f.q) + w(f.a), 0);
}

export function blockWords(blocks: Block[]): number {
  let n = 0;
  for (const b of blocks) {
    switch (b.type) {
      case 'h2': case 'h3': case 'p': n += w(b.text); break;
      case 'ul': case 'ol': n += b.items.reduce((s, t) => s + w(t), 0); break;
      case 'table': n += w(b.caption) + w(b.head.join(' ')) + b.rows.flat().reduce((s, t) => s + w(t), 0); break;
      case 'callout': n += w(b.title) + w(b.text); break;
      case 'formula': n += w(b.lines.join(' ')) + w(b.where); break;
      case 'figure': n += w(b.caption); break;
      case 'process': n += w(b.caption) + b.steps.reduce((s, x) => s + w(x.label) + w(x.sub), 0); break;
      case 'bars': n += w(b.caption) + w(b.note) + b.items.reduce((s, x) => s + w(x.label), 0); break;
    }
  }
  return n;
}

/** Visible words on a calculator page: heading, description, steps, formula and legend, hand method, examples, assumptions, limits, guide and FAQs. */
export function toolWordCount(t: { h1: string; description: string; formula: string[]; explanation: string; example: string; assumptions: string[]; keyPoints?: string[]; guide?: Block[]; faqs?: { q: string; a: string }[]; where?: string; steps?: string[]; handSteps?: string[]; limitations?: string[]; examples?: { title: string; scenario: string }[] }): number {
  const all = (xs?: string[]) => (xs ?? []).reduce((s, x) => s + w(x), 0);
  const ex = t.examples?.length ? t.examples.reduce((s, e) => s + w(e.title) + w(e.scenario), 0) : w(t.example);
  return w(t.h1) + w(t.description) + w(t.formula.join(' ')) + w(t.where) + w(t.explanation) + ex + all(t.assumptions) + all(t.limitations) + all(t.steps) + all(t.handSteps) + all(t.keyPoints) + blockWords(t.guide ?? []) + (t.faqs ?? []).reduce((s, f) => s + w(f.q) + w(f.a), 0);
}

export const blocksHaveDiagram = (blocks: Block[]) => blocks.some((b) => b.type === 'figure' || b.type === 'process' || b.type === 'bars');

export const hasDiagram = (a: Article) => a.blocks.some((b) => b.type === 'figure' || b.type === 'process' || b.type === 'bars');
