/* The owner's page standards (Dec 24, 2026) as a build gate: npx tsx --test src/lib/standards.test.ts
 * Every new batch must pass these before it can merge. Word counts are guidance (see standards.ts). */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES } from '../content/articles';
import { RESOURCE_ARTICLES } from '../content/resource-articles';
import { RESOURCES } from '../content/resources';
import { PAGE_IMAGES } from '../content/images';
import { TOOLS } from './calc/tools';
import { CALC_TOOLS, defaults, fieldError, validate } from './calc/catalog';
import { isPublished, pageByUrl } from './site';
import { checkArticle, checkTool } from './standards';
import { buildPdf, pdfText } from './pdf';

const GUIDES = { ...ARTICLES, ...RESOURCE_ARTICLES };
const fails = (issues: { severity: string; check: string; detail: string }[]) => issues.filter((i) => i.severity === 'fail').map((i) => `${i.check}: ${i.detail}`);

test('every guide meets the hard page standards (structure, FAQs, sources, visuals, SEO, links, dates)', () => {
  const bad: string[] = [];
  for (const [url, a] of Object.entries(GUIDES)) {
    const live = a.related.filter((l) => isPublished(l.href) || /^\/[a-z-]+(\/[a-z-]+)?$/.test(l.href)).length;
    const f = fails(checkArticle(a, { format: pageByUrl(url)?.format ?? 'Educational Guide', hasPhoto: Boolean(PAGE_IMAGES[url]), liveRelated: live }).issues);
    if (f.length) bad.push(`${url}: ${f.join('; ')}`);
  }
  assert.deepEqual(bad, []);
});

test('every calculator meets the page standards (formula legend, steps, 3–5 examples, limits, sources, review date)', () => {
  const bad: string[] = [];
  for (const t of TOOLS) {
    const f = fails(checkTool(t, { hasPhoto: Boolean(PAGE_IMAGES[`/tools/${t.slug}`]), liveRelated: t.related.filter((l) => isPublished(l.href)).length, inputCount: t.inputs.length }).issues);
    if (f.length) bad.push(`${t.slug}: ${f.join('; ')}`);
  }
  assert.deepEqual(bad, []);
});

test('worked examples run through the calculator without errors, so the page shows the calculator’s own results', () => {
  for (const t of TOOLS) {
    for (const e of t.examples ?? []) {
      assert.ok(!('error' in e.result), `${t.slug} / ${e.title}: ${'error' in e.result ? e.result.error : ''}`);
      assert.deepEqual(validate(t, e.values), {}, `${t.slug} / ${e.title} has inputs the form would reject`);
      assert.deepEqual(t.compute(e.values), e.result, `${t.slug} / ${e.title} result drifted`);
      for (const [k, val] of Object.entries(e.values)) {
        const inp = t.inputs.find((i) => i.id === k);
        assert.ok(inp, `${t.slug} / ${e.title}: unknown input ${k}`);
        if (inp!.kind === 'select') assert.ok(inp!.options.some((o) => o.value === val), `${t.slug} / ${e.title}: ${k}=${val} is not an option`);
      }
    }
  }
});

test('every calculator’s starting values are valid and give a result', () => {
  for (const t of CALC_TOOLS) {
    assert.deepEqual(validate(t, defaults(t)), {}, t.slug);
    assert.ok(!('error' in t.compute(defaults(t))), t.slug);
  }
});

test('field validation: blanks, zero and negatives are caught where they make no sense', () => {
  const area = { id: 'a', label: 'Area', kind: 'number' as const, unit: 'ft²', default: 300 };
  assert.equal(fieldError(area, NaN), 'Enter a number.');
  assert.equal(fieldError(area, 0), 'Must be greater than zero.');
  assert.equal(fieldError(area, -5), 'Must be greater than zero.');
  assert.equal(fieldError(area, 250), null);
  assert.equal(fieldError({ ...area, unit: '°F' }, -10), null, 'temperatures may be negative');
  assert.equal(fieldError({ ...area, label: 'Surface temperature (optional)', unit: '°F' }, NaN), null, 'optional fields may be blank');
  assert.equal(fieldError({ ...area, min: 1 }, 0.5), 'Must be 1 or more.');
});

test('PDF download: a valid file with a correct cross-reference table and no raw non-ASCII bytes', () => {
  const bytes = buildPdf([{ text: 'Duct Size Calculator: 10.3 in, 509 ft/min, Δp ≈ 0.08 in. w.c. — 2 × 3 ÷ 4 °F ft²', bold: true }, ...Array.from({ length: 120 }, (_, i) => ({ text: `Line ${i} (with parentheses) and a back\\slash` }))], 'Test');
  const s = new TextDecoder().decode(bytes);
  assert.ok(s.startsWith('%PDF-1.4') && s.trimEnd().endsWith('%%EOF'));
  assert.ok([...bytes].every((b) => b < 128), 'non-ASCII must be escaped');
  const xref = Number(s.slice(s.lastIndexOf('startxref') + 10).trim().split('\n')[0]);
  assert.ok(s.slice(xref).startsWith('xref'));
  const offsets = s.slice(xref).split('\n').slice(3).filter((l) => / n $/.test(l)).map((l) => Number(l.slice(0, 10)));
  offsets.forEach((o, i) => assert.ok(s.slice(o).startsWith(`${i + 1} 0 obj`), `object ${i + 1} offset`));
  assert.ok((s.match(/\/Type \/Page /g) ?? []).length >= 2, 'long results flow onto a second page');
  assert.equal(pdfText('a(b)c\\'), 'a\\(b\\)c\\\\');
  assert.equal(pdfText('25 °F'), '25 \\260F');
});

test('SEO: titles and descriptions are unique across guides, calculators and charts', () => {
  const titles = [...Object.values(GUIDES).map((a) => a.seoTitle), ...TOOLS.map((t) => t.title), ...Object.values(RESOURCES).map((r) => r.seoTitle)];
  const descs = [...Object.values(GUIDES).map((a) => a.description), ...TOOLS.map((t) => t.description), ...Object.values(RESOURCES).map((r) => r.description)];
  const dup = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i);
  assert.deepEqual(dup(titles.map((t) => t.toLowerCase())), []);
  assert.deepEqual(dup(descs.map((t) => t.toLowerCase())), []);
  for (const t of TOOLS) assert.ok(t.title.length <= 65 && t.description.length >= 70 && t.description.length <= 165, `${t.slug} title or description length`);
});

test('images: every page photo is WebP or AVIF with descriptive alt text', () => {
  for (const [u, im] of Object.entries(PAGE_IMAGES)) {
    assert.match(im.src, /\.(webp|avif)$/, `${u} image format`);
    assert.ok(im.alt.split(/\s+/).length >= 5, `${u} alt text too short`);
    assert.ok(!/^(image|photo|picture) of\b/i.test(im.alt), `${u} alt text starts with filler`);
  }
});
