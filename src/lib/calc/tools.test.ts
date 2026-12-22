/* Run: npx tsx --test src/lib/calc/tools.test.ts — every tool computes a result from its defaults */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOOLS, defaults } from './tools';
for (const t of TOOLS) {
  test(`${t.slug} computes from defaults`, () => {
    const r = t.compute(defaults(t));
    assert.ok(!('error' in r), JSON.stringify(r));
    console.log(t.slug, JSON.stringify(r));
  });
}
test('unique slugs', () => assert.equal(new Set(TOOLS.map((t) => t.slug)).size, TOOLS.length));

test('unit converter: 10 gpm = 37.85 L/min; 1 cfs = 448.8 gpm; 100 L/min = 26.42 gpm', () => {
  const t = TOOLS.find((x) => x.slug === 'hvac-unit-converter')!;
  const v = (kind: string, x: number) => { const r = t.compute({ ...defaults(t), kind, x: String(x) } as never); assert.ok('primary' in r); return r as { primary: { value: string } }; };
  assert.equal(v('gpm', 10).primary.value, '37.85');
  assert.equal(v('cfs', 1).primary.value, '448.8');
  assert.equal(v('lpm', 100).primary.value, '26.42');
});
