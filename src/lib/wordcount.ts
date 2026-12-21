import type { Article } from '@/content/types';

const w = (s: string | undefined) => (s ? s.split(/\s+/).filter(Boolean).length : 0);

/** Visible words in an article: intro, body blocks, tables, diagrams' text and FAQs. */
export function wordCount(a: Article): number {
  let n = w(a.title) + w(a.intro);
  for (const b of a.blocks) {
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
  return n + a.faqs.reduce((s, f) => s + w(f.q) + w(f.a), 0);
}

export const hasDiagram = (a: Article) => a.blocks.some((b) => b.type === 'figure' || b.type === 'process' || b.type === 'bars');
