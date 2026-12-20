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
