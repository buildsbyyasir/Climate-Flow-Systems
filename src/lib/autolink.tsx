import Link from 'next/link';
import type { ReactNode } from 'react';
import { ANCHORS } from '@/content/anchors';
import { ARTICLES } from '@/content/articles';
import { RESOURCE_ARTICLES } from '@/content/resource-articles';
import { TOOLS } from '@/lib/calc/tools';
import { isPublished } from './site';

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PHRASES = new Map<string, string>();
for (const [href, list] of Object.entries(ANCHORS)) for (const p of list) if (!PHRASES.has(p.toLowerCase())) PHRASES.set(p.toLowerCase(), href);
const PATTERN = `(?<![\\w-])(${[...PHRASES.keys()].sort((a, b) => b.length - a.length).map(esc).join('|')})(?![\\w-])`;

/** How often each page is already listed in other pages' "related" boxes; less-linked pages win ties for a link. */
export const BASE = new Map<string, number>();
for (const a of [...Object.values(ARTICLES), ...Object.values(RESOURCE_ARTICLES), ...TOOLS]) for (const r of a.related ?? []) BASE.set(r.href, (BASE.get(r.href) ?? 0) + 1);

/**
 * Adds contextual internal links to body paragraphs: at most one link per paragraph, each target once per page,
 * never a link to the page itself, and only to published pages. Within a paragraph the target with the fewest
 * existing links is preferred, which spreads links toward pages that need them. Create one Linker per page.
 */
export class Linker {
  private used = new Set<string>();
  private count = 0;
  constructor(private self: string, private max = 12) { this.used.add(self); }

  link(text: string): ReactNode {
    if (this.count >= this.max) return text;
    const re = new RegExp(PATTERN, 'gi');
    let best: { index: number; match: string; href: string; score: number } | null = null;
    for (let m = re.exec(text); m; m = re.exec(text)) {
      const href = PHRASES.get(m[0].toLowerCase());
      if (!href || this.used.has(href) || !isPublished(href)) continue;
      const score = BASE.get(href) ?? 0;
      if (!best || score < best.score) best = { index: m.index, match: m[0], href, score };
    }
    if (!best) return text;
    this.used.add(best.href); this.count++;
    return <>{text.slice(0, best.index)}<Link href={best.href} className="ctx">{best.match}</Link>{text.slice(best.index + best.match.length)}</>;
  }
}
