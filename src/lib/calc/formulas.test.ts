/* Run: npx tsx --test src/lib/calc/formulas.test.ts */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as f from './formulas';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} not within ${tol} of ${b}`);

test('CFM from ACH: 14×12×8 at 6 ACH = 134.4', () => {
  const r = f.cfmFromAch(14, 12, 8, 6)!;
  assert.equal(r.volume, 1344);
  near(r.cfm, 134.4, 1e-9);
});
test('ACH from CFM is the inverse', () => near(f.achFromCfm(134.4, 1344)!, 6, 1e-9));
test('Sensible-load CFM: 2600 / (1.08×20) = 120.37', () => near(f.cfmFromSensibleLoad(2600, 20)!, 120.37, 0.01));
test('rejects non-positive input', () => {
  assert.equal(f.cfmFromAch(0, 12, 8, 6), null);
  assert.equal(f.cfmFromSensibleLoad(-1, 20), null);
});
test('duct friction: 8 in at 230 CFM ≈ 0.10 in/100 ft (friction-chart value)', () => {
  near(f.ductFrictionRate(230, 8)!, 0.10, 0.01);
});
test('duct diameter inverts friction', () => {
  const d = f.ductDiameterForFriction(400, 0.08)!;
  near(f.ductFrictionRate(400, d)!, 0.08, 1e-9);
  assert.ok(d > 10 && d < 12, `400 CFM at 0.08 should need ~10–12 in, got ${d}`);
});
test('round duct velocity: 400 CFM in 10 in ≈ 733 fpm', () => near(f.roundDuctVelocity(400, 10)!, 733.4, 0.5));
test('equivalent round of 12×8 ≈ 10.7 in', () => near(f.equivalentRoundDiameter(12, 8)!, 10.7, 0.1));
test('Manual D friction: 0.2 ASP over 250 ft TEL = 0.08', () => near(f.designFrictionRate(0.2, 250)!, 0.08, 1e-12));
test('TESP adds magnitudes', () => near(f.totalExternalStatic(0.48, -0.32)!, 0.8, 1e-12));
test('ASHRAE 62.2: 2000 ft², 3 BR = 90 CFM', () => assert.equal(f.ashrae622Ventilation(2000, 3), 90));
test('moisture: 50 CFM × 30 gr → 0.964 lb/h', () => {
  const m = f.moistureLoad(50, 30)!;
  near(m.lbPerHour, 0.9643, 0.001);
  near(m.pintsPerDay, 22.25, 0.05);
});
test('ENERGY STAR room AC: 400 ft² sunny, 3 people', () => assert.equal(f.roomAcBtu(400, 'sunny', 3, false)!.btuh, 10500));
test('ENERGY STAR room AC: out of range above 2500 ft²', () => assert.equal(f.roomAcBtu(3000, 'normal', 2, false)!.outOfRange, true));
test('SEER: 36k BTU/h, 1000 h, 10→16 SEER2 saves 1350 kWh', () => near(f.seerSavings(36000, 1000, 10, 16, 0.15)!.kwhSaved, 1350, 1e-9));
test('pipe volume: 2 in × 100 ft = 16.32 gal', () => near(f.pipeVolume(2, 100)!.gallons, 16.32, 0.01));
test('pipe velocity: 10 gpm in 1 in ≈ 4.08 ft/s', () => near(f.pipeVelocity(10, 1)!, 4.085, 0.01));
test('Darcy–Weisbach laminar uses 64/Re', () => {
  const r = f.darcyWeisbach({ flowM3s: 1e-6, diameterM: 0.01, lengthM: 1, roughnessM: 0, kinematicViscosity: 1e-6, density: 1000 })!;
  assert.equal(r.regime, 'laminar');
  near(r.frictionFactor, 64 / r.reynolds, 1e-12);
});
test('Swamee–Jain within 2% of Moody value (Re 1e5, ε/D 1e-4 → f≈0.0185)', () => near(f.swameeJain(1e5, 1e-4), 0.0185, 0.0004));
