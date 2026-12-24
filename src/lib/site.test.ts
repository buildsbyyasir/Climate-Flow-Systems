/* Content integrity checks: npx tsx --test src/lib/site.test.ts */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAGES, CATEGORIES, subcategoriesOf, publishedPages } from './site';
import { ARTICLES as CORE_ARTICLES } from '../content/articles';
import { RESOURCE_ARTICLES } from '../content/resource-articles';
const ARTICLES = { ...CORE_ARTICLES, ...RESOURCE_ARTICLES };
import { RESOURCES } from '../content/resources';
import { TOOLS } from './calc/tools';

test('every URL in the inventory is unique (no cannibalizing duplicates)', () => {
  assert.equal(new Set(PAGES.map((p) => p.url)).size, PAGES.length);
});
test('every primary keyword maps to exactly one page', () => {
  assert.equal(new Set(PAGES.map((p) => p.primaryKeyword)).size, PAGES.length);
});
test('every category carries all eight content formats', () => {
  const eight = ['Calculator', 'Educational Guide', 'Engineering Guide', 'Troubleshooting Guide', 'Equipment Review', 'Comparison', 'Installation & Maintenance', 'Technical Resource'];
  for (const c of CATEGORIES) for (const f of eight) assert.ok(PAGES.some((p) => p.category === c.slug && p.format === f), `${c.slug} lacks ${f}`);
});
test('seven main categories, each with subcategories', () => {
  assert.equal(CATEGORIES.length, 7);
  for (const c of CATEGORIES) assert.ok(subcategoriesOf(c.slug).length > 0, c.slug);
});
test('every article and resource URL exists in the inventory', () => {
  const urls = new Set(PAGES.map((p) => p.url));
  for (const u of [...Object.keys(ARTICLES), ...Object.keys(RESOURCES)]) assert.ok(urls.has(u), `not in inventory: ${u}`);
});
test('every tool URL exists in the inventory', () => {
  const urls = new Set(PAGES.map((p) => p.url));
  for (const t of TOOLS) assert.ok(urls.has(`/tools/${t.slug}`), t.slug);
});
test('internal links inside content point to published pages or hubs', () => {
  const published = new Set(publishedPages().map((p) => p.url));
  const hubs = new Set(['/tools', '/resources', ...CATEGORIES.map((c) => `/${c.slug}`), ...CATEGORIES.flatMap((c) => subcategoriesOf(c.slug).map((s) => `/${c.slug}/${s.slug}`))]);
  // Article links must resolve. Tool links may name planned pages: the UI hides unpublished links until they go live.
  const links = Object.values(ARTICLES).flatMap((a) => a.related.map((r) => r.href));
  assert.deepEqual(links.filter((h) => !published.has(h) && !hubs.has(h)), []);
  for (const t of TOOLS) assert.ok(t.related.some((r) => published.has(r.href)), `${t.slug} has no live related link`);
});
test('article metadata lengths are sane', () => {
  for (const [u, a] of Object.entries(ARTICLES)) {
    assert.ok(a.seoTitle.length <= 65, `${u} title ${a.seoTitle.length}`);
    assert.ok(a.description.length >= 70 && a.description.length <= 165, `${u} description ${a.description.length}`);
  }
});

test('every published page has a hero photo file', async () => {
  const { PAGE_IMAGES } = await import('../content/images');
  const fs = await import('node:fs');
  for (const [u, im] of Object.entries(PAGE_IMAGES)) assert.ok(fs.existsSync(`public${im.src}`), `${u} missing ${im.src}`);
  for (const u of Object.keys(ARTICLES)) assert.ok(PAGE_IMAGES[u], `${u} has no photo`);
});

test('articles meet the 1,800-word and diagram standard (legacy list may only shrink)', async () => {
  const { wordCount, hasDiagram } = await import('./wordcount');
  const legacy: string[] = (await import('./legacy-short.json', { with: { type: 'json' } })).default;
  for (const [u, a] of Object.entries(ARTICLES)) {
    const ok = wordCount(a) >= 1800 && hasDiagram(a);
    if (legacy.includes(u)) { assert.ok(!ok, `${u} now meets the standard: remove it from legacy-short.json`); continue; }
    assert.ok(wordCount(a) >= 1800, `${u} has ${wordCount(a)} words`);
    assert.ok(hasDiagram(a), `${u} has no diagram`);
    assert.ok(a.keyPoints && a.keyPoints.length >= 3 && a.keyPoints.length <= 6, `${u} needs 3–6 key takeaways`);
    for (const k of a.keyPoints) assert.ok(k.length <= 220, `${u} takeaway too long: ${k.slice(0, 40)}`);
  }
});

test('calculators with a long-form guide meet the 1,800-word and diagram standard', async () => {
  const { TOOL_GUIDES } = await import('../content/tool-guides');
  const { toolWordCount, blocksHaveDiagram } = await import('./wordcount');
  for (const slug of Object.keys(TOOL_GUIDES)) {
    const t = TOOLS.find((x) => x.slug === slug);
    assert.ok(t, slug);
    assert.ok(toolWordCount(t!) >= 1800, `${slug}: ${toolWordCount(t!)} words`);
    assert.ok(blocksHaveDiagram(t!.guide ?? []), `${slug}: no diagram`);
    assert.ok((t!.keyPoints ?? []).length >= 3 && (t!.keyPoints ?? []).length <= 6, `${slug}: key points`);
  }
});

test('no page shows "illustrative", "illustration" or "placeholder" wording (owner rule, Dec 23 2026)', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const dir = new URL('../content/', import.meta.url);
  const hits = readdirSync(dir).filter((f) => f.endsWith('.ts')).flatMap((f) => {
    const text = readFileSync(new URL(f, dir), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    return [...text.matchAll(/.{0,40}\b(illustrat\w*|placeholder\w*)\b.{0,20}/gi)].map((m) => `${f}: ${m[0]}`);
  });
  assert.deepEqual(hits, [], 'Use "example" or "worked example" instead');
});
