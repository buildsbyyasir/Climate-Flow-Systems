/** Second set of engineering formulas (psychrometrics, loads, fans, grilles, refrigeration). US units unless noted. */

const pos = (...v: number[]) => v.every((x) => Number.isFinite(x) && x > 0);
export const fToC = (f: number) => ((f - 32) * 5) / 9;
export const cToF = (c: number) => (c * 9) / 5 + 32;

/** Saturation vapor pressure over water, hPa (Magnus–Tetens, Alduchov & Eskridge 1996 coefficients). Valid ≈ −40…+50 °C. */
export const satVaporPressureHpa = (tC: number) => 6.1094 * Math.exp((17.625 * tC) / (tC + 243.04));

/** Dew point (°F) from dry-bulb (°F) and relative humidity (%), Magnus form. */
export function dewPointF(tF: number, rh: number) {
  if (!Number.isFinite(tF) || !(rh > 0 && rh <= 100)) return null;
  const t = fToC(tF);
  const g = Math.log(rh / 100) + (17.625 * t) / (243.04 + t);
  return cToF((243.04 * g) / (17.625 - g));
}

/** Standard atmospheric pressure (psia) at elevation (ft), ASHRAE Fundamentals Ch. 1 eq. 3. */
export const pressureAtAltitudePsia = (ft: number) => 14.696 * Math.pow(1 - 6.8754e-6 * ft, 5.2559);

/** Psychrometric state from dry-bulb °F, RH % and elevation ft. */
export function psychrometrics(tF: number, rh: number, elevationFt = 0) {
  if (!Number.isFinite(tF) || !(rh > 0 && rh <= 100) || !(elevationFt >= 0)) return null;
  const p = pressureAtAltitudePsia(elevationFt);
  const pws = satVaporPressureHpa(fToC(tF)) * 0.0145038; // hPa → psia
  const pw = (rh / 100) * pws;
  const W = (0.621945 * pw) / (p - pw); // lb water / lb dry air
  const h = 0.24 * tF + W * (1061 + 0.444 * tF); // Btu/lb dry air
  const v = (0.370486 * (tF + 459.67) * (1 + 1.607858 * W)) / p; // ft³/lb dry air
  return { pressurePsia: p, humidityRatio: W, grains: W * 7000, enthalpy: h, specificVolume: v, dewPoint: dewPointF(tF, rh)! };
}

/** Envelope conduction + infiltration heat loss. Q = Σ(A/R)·ΔT + 0.018·ACH·V·ΔT (Btu/h). */
export function heatLoss(o: { walls: number; wallR: number; windows: number; windowU: number; ceiling: number; ceilingR: number; volume: number; ach: number; indoorF: number; outdoorF: number }) {
  const dt = o.indoorF - o.outdoorF;
  if (!pos(o.wallR, o.ceilingR, o.windowU, o.volume, dt) || !(o.walls >= 0 && o.windows >= 0 && o.ceiling >= 0 && o.ach >= 0)) return null;
  const netWall = Math.max(o.walls - o.windows, 0);
  const wall = (netWall / o.wallR) * dt;
  const window = o.windows * o.windowU * dt;
  const ceiling = (o.ceiling / o.ceilingR) * dt;
  const infiltration = 0.018 * o.ach * o.volume * dt; // 0.018 = 0.075 lb/ft³ × 0.24 Btu/lb·°F
  return { wall, window, ceiling, infiltration, total: wall + window + ceiling + infiltration };
}

/** Series R-value of layers; U = 1/R. */
export function seriesR(layers: number[]) {
  const ok = layers.filter((r) => Number.isFinite(r) && r > 0);
  if (!ok.length) return null;
  const r = ok.reduce((a, b) => a + b, 0);
  return { r, u: 1 / r };
}

/** Air purifier: ACH = CADR × 60 / V. AHAM guidance: CADR (smoke) ≥ 2/3 of floor area for 8 ft ceilings (≈ 5 ACH). */
export function purifierAch(cadr: number, areaFt2: number, ceilingFt: number) {
  if (!pos(cadr, areaFt2, ceilingFt)) return null;
  const v = areaFt2 * ceilingFt;
  return { ach: (cadr * 60) / v, recommendedCadr: (2 / 3) * areaFt2 * (ceilingFt / 8) };
}

/** Fan affinity laws for the same fan: Q ∝ N, ΔP ∝ N², power ∝ N³. */
export function fanLaws(q1: number, p1: number, w1: number, ratio: number) {
  if (!pos(q1, p1, w1, ratio)) return null;
  return { q2: q1 * ratio, p2: p1 * ratio ** 2, w2: w1 * ratio ** 3 };
}

/** Total effective length = straight runs + fitting equivalent lengths (supply + return). */
export function totalEffectiveLength(supplyStraight: number, supplyFittings: number, returnStraight: number, returnFittings: number) {
  const v = [supplyStraight, supplyFittings, returnStraight, returnFittings];
  if (!v.every((x) => Number.isFinite(x) && x >= 0) || v.reduce((a, b) => a + b, 0) <= 0) return null;
  return v.reduce((a, b) => a + b, 0);
}

/** Return grille sizing: free area = CFM ÷ face velocity; gross = free ÷ free-area ratio. Areas in in². */
export function grilleSize(cfm: number, faceVelocityFpm: number, freeAreaRatio: number) {
  if (!pos(cfm, faceVelocityFpm) || !(freeAreaRatio > 0 && freeAreaRatio <= 1)) return null;
  const freeIn2 = (cfm / faceVelocityFpm) * 144;
  return { freeIn2, grossIn2: freeIn2 / freeAreaRatio };
}

/**
 * Target superheat for fixed-orifice (piston) systems, the widely used manufacturer chart fit:
 * SH = (3 × indoor wet-bulb − 80 − outdoor dry-bulb) / 2. Results below ~5 °F mean "do not charge by superheat".
 */
export function targetSuperheat(indoorWbF: number, outdoorDbF: number) {
  if (!Number.isFinite(indoorWbF) || !Number.isFinite(outdoorDbF)) return null;
  return (3 * indoorWbF - 80 - outdoorDbF) / 2;
}
export const superheat = (suctionLineF: number, evapSatF: number) => (Number.isFinite(suctionLineF) && Number.isFinite(evapSatF) ? suctionLineF - evapSatF : null);
export const subcooling = (condSatF: number, liquidLineF: number) => (Number.isFinite(condSatF) && Number.isFinite(liquidLineF) ? condSatF - liquidLineF : null);

/** IRC R806.2 attic ventilation net free area: 1/150 of attic floor, or 1/300 when the code's conditions are met. Returns in². */
export function atticNfa(atticFloorFt2: number, ratio: 150 | 300) {
  if (!pos(atticFloorFt2)) return null;
  const totalIn2 = (atticFloorFt2 / ratio) * 144;
  return { totalIn2, intakeIn2: totalIn2 / 2, exhaustIn2: totalIn2 / 2 };
}

/** Length units to feet. */
export const LEN_TO_FT: Record<string, number> = { ft: 1, in: 1 / 12, yd: 3, m: 3.280839895, cm: 0.03280839895 };

/**
 * Volume in cubic feet of a box (L × W × H) or cylinder (π × (d/2)² × h), times a quantity,
 * with conversions: 1 ft³ = 1,728 in³ = 1/27 yd³ = 0.028316846592 m³ = 7.48051948 US gal = 28.316846592 L.
 */
export function cubicFeet(shape: string, unit: string, length: number, width: number, height: number, diameter: number, qty = 1) {
  const k = LEN_TO_FT[unit];
  if (!k || !pos(qty)) return null;
  let ft3: number;
  if (shape === 'cylinder') {
    if (!pos(diameter, height)) return null;
    ft3 = Math.PI * ((diameter * k) / 2) ** 2 * (height * k);
  } else {
    if (!pos(length, width, height)) return null;
    ft3 = length * k * width * k * height * k;
  }
  ft3 *= qty;
  return { ft3, in3: ft3 * 1728, yd3: ft3 / 27, m3: ft3 * 0.028316846592, gal: ft3 * 7.48051948, liters: ft3 * 28.316846592 };
}

/** EER = Btu/h ÷ W; COP = EER ÷ 3.412142; kW per ton = 12 ÷ EER; annual kWh = W × hours ÷ 1000. */
export function eerFrom(capacityBtuh: number, watts: number) {
  if (!pos(capacityBtuh, watts)) return null;
  const eer = capacityBtuh / watts;
  return { eer, cop: eer / 3.412142, kwPerTon: 12 / eer };
}
