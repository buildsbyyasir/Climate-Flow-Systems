import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as f from './formulas2';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} not within ${tol} of ${b}`);

test('dew point: 70 °F / 50% ≈ 50.5 °F', () => near(f.dewPointF(70, 50)!, 50.5, 0.4));
test('dew point equals dry bulb at 100% RH', () => near(f.dewPointF(75, 100)!, 75, 0.01));
test('sea-level pressure 14.696 psia; 5,000 ft ≈ 12.23 psia', () => { near(f.pressureAtAltitudePsia(0), 14.696, 1e-9); near(f.pressureAtAltitudePsia(5000), 12.23, 0.02); });
test('psychrometrics 75 °F / 50% at sea level: W ≈ 0.0093, ≈ 65 gr/lb, h ≈ 28.1 Btu/lb', () => {
  const s = f.psychrometrics(75, 50)!;
  near(s.humidityRatio, 0.0093, 0.0002);
  near(s.grains, 65, 1.5);
  near(s.enthalpy, 28.1, 0.4);
  near(s.specificVolume, 13.68, 0.05);
});
test('heat loss example: walls + windows + ceiling + infiltration', () => {
  const r = f.heatLoss({ walls: 1200, wallR: 13, windows: 200, windowU: 0.3, ceiling: 1000, ceilingR: 38, volume: 8000, ach: 0.5, indoorF: 70, outdoorF: 10 })!;
  near(r.wall, (1000 / 13) * 60, 1e-9);
  near(r.window, 200 * 0.3 * 60, 1e-9);
  near(r.infiltration, 0.018 * 0.5 * 8000 * 60, 1e-9);
  near(r.total, 4615.4 + 3600 + 1578.9 + 4320, 1);
});
test('series R: 0.68 + 0.45 + 13 + 0.17 = 14.3, U = 0.0699', () => { const r = f.seriesR([0.68, 0.45, 13, 0.17])!; near(r.r, 14.3, 1e-9); near(r.u, 0.0699, 0.0001); });
test('purifier: CADR 200 in 300 ft² × 8 ft = 5 ACH; recommended 200', () => { const r = f.purifierAch(200, 300, 8)!; near(r.ach, 5, 1e-9); near(r.recommendedCadr, 200, 1e-9); });
test('fan laws at 80% speed: 0.8 Q, 0.64 P, 0.512 W', () => { const r = f.fanLaws(1000, 0.5, 400, 0.8)!; near(r.q2, 800, 1e-9); near(r.p2, 0.32, 1e-9); near(r.w2, 204.8, 1e-9); });
test('TEL sums parts', () => assert.equal(f.totalEffectiveLength(60, 120, 25, 45), 250));
test('grille: 400 CFM at 400 fpm → 144 in² free; 70% ratio → 205.7 in² gross', () => { const g = f.grilleSize(400, 400, 0.7)!; near(g.freeIn2, 144, 1e-9); near(g.grossIn2, 205.7, 0.1); });
test('target superheat: WB 63, OD 85 → 12 °F', () => assert.equal(f.targetSuperheat(63, 85), 12));
test('superheat and subcooling arithmetic', () => { assert.equal(f.superheat(55, 45), 10); assert.equal(f.subcooling(110, 100), 10); });
test('attic NFA: 1,500 ft² at 1/150 = 1,440 in², split 720/720', () => { const a = f.atticNfa(1500, 150)!; near(a.totalIn2, 1440, 1e-9); near(a.intakeIn2, 720, 1e-9); });
