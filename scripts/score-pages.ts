/* Scores every published page against the owner's page standards.
 * Run: npx tsx scripts/score-pages.ts [outDir]   (writes scorecard.csv and scorecard.md) */
import { writeFileSync, mkdirSync } from 'node:fs';
import { ARTICLES } from '../src/content/articles';
import { RESOURCE_ARTICLES } from '../src/content/resource-articles';
import { RESOURCES } from '../src/content/resources';
import { PAGE_IMAGES } from '../src/content/images';
import { TOOLS } from '../src/lib/calc/tools';
import { pageByUrl, isPublished } from '../src/lib/site';
import { checkArticle, checkTool, isAuthority, type Issue } from '../src/lib/standards';

const out = process.argv[2] ?? '.';
mkdirSync(out, { recursive: true });
type Row = { url: string; kind: string; type: string; words: number; issues: Issue[] };
const rows: Row[] = [];

for (const [url, a] of Object.entries({ ...ARTICLES, ...RESOURCE_ARTICLES })) {
  const p = pageByUrl(url);
  const r = checkArticle(a, { format: p?.format ?? 'Educational Guide', hasPhoto: Boolean(PAGE_IMAGES[url]), liveRelated: a.related.filter((l) => isPublished(l.href) || /^\/[a-z-]+(\/[a-z-]+)?$/.test(l.href)).length });
  rows.push({ url, kind: 'article', type: r.type, words: r.words, issues: r.issues });
}
for (const t of TOOLS) {
  const url = `/tools/${t.slug}`;
  const r = checkTool(t, { hasPhoto: Boolean(PAGE_IMAGES[url]), liveRelated: t.related.filter((l) => isPublished(l.href)).length, inputCount: t.inputs.length });
  rows.push({ url, kind: 'calculator', type: r.type, words: r.words, issues: r.issues });
}
for (const [url, r] of Object.entries(RESOURCES)) {
  const issues: Issue[] = [];
  if (!r.references.some(isAuthority)) issues.push({ check: 'sources', detail: 'no authority reference', severity: 'fail' });
  if (r.seoTitle.length > 65) issues.push({ check: 'seo', detail: `title ${r.seoTitle.length}`, severity: 'fail' });
  rows.push({ url, kind: 'chart', type: 'Reference chart', words: 0, issues });
}

const fails = (r: Row) => r.issues.filter((i) => i.severity === 'fail');
const csv = ['url,kind,content_type,words,status,fails,warnings',
  ...rows.map((r) => [r.url, r.kind, r.type, r.words, fails(r).length ? 'needs work' : 'meets standard',
    `"${fails(r).map((i) => `${i.check}: ${i.detail}`).join('; ')}"`, `"${r.issues.filter((i) => i.severity === 'warn').map((i) => `${i.check}: ${i.detail}`).join('; ')}"`].join(','))].join('\n');
writeFileSync(`${out}/scorecard.csv`, csv + '\n');

const byCheck = new Map<string, number>();
for (const r of rows) for (const i of new Set(fails(r).map((x) => x.check))) byCheck.set(i, (byCheck.get(i) ?? 0) + 1);
const warnBy = new Map<string, number>();
for (const r of rows) for (const i of new Set(r.issues.filter((x) => x.severity === 'warn').map((x) => x.check))) warnBy.set(i, (warnBy.get(i) ?? 0) + 1);
const ok = rows.filter((r) => !fails(r).length).length;
const md = [`# Page standards scorecard`, '', `Pages scored: ${rows.length} (${rows.filter((r) => r.kind === 'article').length} guides, ${rows.filter((r) => r.kind === 'calculator').length} calculators, ${rows.filter((r) => r.kind === 'chart').length} charts). Meet every hard check: ${ok}.`, '',
  '## Pages failing each check', '', '| Check | Pages |', '| --- | --- |', ...[...byCheck].sort((a, b) => b[1] - a[1]).map(([k, n]) => `| ${k} | ${n} |`), '',
  '## Notes (soft checks)', '', '| Check | Pages |', '| --- | --- |', ...[...warnBy].sort((a, b) => b[1] - a[1]).map(([k, n]) => `| ${k} | ${n} |`), '',
  '## Pages that need work', '', ...rows.filter((r) => fails(r).length).map((r) => `- ${r.url}: ${fails(r).map((i) => `${i.check} (${i.detail})`).join('; ')}`), ''].join('\n');
writeFileSync(`${out}/scorecard.md`, md);
console.log(md.split('## Pages that need work')[0]);
