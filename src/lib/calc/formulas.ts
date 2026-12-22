/**
 * Engineering formulas used by the ClimateFlowSystems calculators.
 * Pure functions, US customary units unless noted. Every constant is documented with its basis.
 */

/** Standard air: density 0.075 lb/ft³, cp 0.24 Btu/lb·°F → 0.075 × 0.24 × 60 = 1.08 */
export const SENSIBLE_FACTOR = 1.08;
/** 4.5 = 0.075 lb/ft³ × 60 min/h (mass flow of standard air per CFM, lb/h) */
export const MASS_FACTOR = 4.5;
export const GRAINS_PER_LB = 7000;
/** 1 US pint of water at ~60 °F weighs ≈ 1.04 lb */
export const LB_PER_PINT = 1.04;

const pos = (...v: number[]) => v.every((x) => Number.isFinite(x) && x > 0);

/** Room airflow from air changes per hour. CFM = V × ACH / 60 */
export function cfmFromAch(lengthFt: number, widthFt: number, heightFt: number, ach: number) {
  if (!pos(lengthFt, widthFt, heightFt, ach)) return null;
  const volume = lengthFt * widthFt * heightFt;
  return { volume, cfm: (volume * ach) / 60 };
}

/** Air changes per hour from measured or design CFM. ACH = CFM × 60 / V */
export function achFromCfm(cfm: number, volumeFt3: number) {
  if (!pos(cfm, volumeFt3)) return null;
  return (cfm * 60) / volumeFt3;
}

/** Sensible-load airflow. CFM = Qs / (1.08 × ΔT) */
export function cfmFromSensibleLoad(btuh: number, deltaT: number) {
  if (!pos(btuh, deltaT)) return null;
  return btuh / (SENSIBLE_FACTOR * deltaT);
}

/**
 * Round-duct friction loss for galvanized steel duct, standard air
 * (fit of the ASHRAE friction chart): Δp (in. w.c. per 100 ft) = 0.109136 × Q^1.9 / D^5.02
 */
export function ductFrictionRate(cfm: number, diameterIn: number) {
  if (!pos(cfm, diameterIn)) return null;
  return (0.109136 * Math.pow(cfm, 1.9)) / Math.pow(diameterIn, 5.02);
}

/** Inverse of ductFrictionRate: diameter (in) that carries Q at friction rate f. */
export function ductDiameterForFriction(cfm: number, frictionPer100: number) {
  if (!pos(cfm, frictionPer100)) return null;
  return Math.pow((0.109136 * Math.pow(cfm, 1.9)) / frictionPer100, 1 / 5.02);
}

/** Velocity (ft/min) in a round duct. V = Q / A, A = πD²/4 in ft² */
export function roundDuctVelocity(cfm: number, diameterIn: number) {
  if (!pos(cfm, diameterIn)) return null;
  const areaFt2 = (Math.PI * diameterIn * diameterIn) / 4 / 144;
  return cfm / areaFt2;
}

/** Equivalent round diameter of a rectangular duct (Huebscher): De = 1.30 (ab)^0.625 / (a+b)^0.25 */
export function equivalentRoundDiameter(aIn: number, bIn: number) {
  if (!pos(aIn, bIn)) return null;
  return (1.3 * Math.pow(aIn * bIn, 0.625)) / Math.pow(aIn + bIn, 0.25);
}

/** ACCA Manual D design friction rate. FR = ASP × 100 / TEL */
export function designFrictionRate(availableStaticInWc: number, totalEffectiveLengthFt: number) {
  if (!pos(availableStaticInWc, totalEffectiveLengthFt)) return null;
  return (availableStaticInWc * 100) / totalEffectiveLengthFt;
}

/** Total external static pressure from supply (+) and return (−) readings, as magnitudes. */
export function totalExternalStatic(supplyInWc: number, returnInWc: number) {
  if (!Number.isFinite(supplyInWc) || !Number.isFinite(returnInWc)) return null;
  return Math.abs(supplyInWc) + Math.abs(returnInWc);
}

/** Volumetric flow Q = A × V. Returns ft³/min, gpm and m³/h for an area in ft² and velocity in ft/min. */
export function flowRate(areaFt2: number, velocityFpm: number) {
  if (!pos(areaFt2, velocityFpm)) return null;
  const cfm = areaFt2 * velocityFpm;
  return { cfm, gpm: cfm * 7.48052, m3h: cfm * 1.699011 };
}

/** Internal volume of a pipe. diameter in inches, length in ft → ft³ and US gallons */
export function pipeVolume(innerDiameterIn: number, lengthFt: number) {
  if (!pos(innerDiameterIn, lengthFt)) return null;
  const ft3 = (Math.PI * Math.pow(innerDiameterIn / 12, 2) / 4) * lengthFt;
  return { ft3, gallons: ft3 * 7.48052, liters: ft3 * 28.3168 };
}

/** Mean velocity in a pipe (ft/s) from flow in US gpm and inside diameter in inches. */
export function pipeVelocity(gpm: number, innerDiameterIn: number) {
  if (!pos(gpm, innerDiameterIn)) return null;
  const areaFt2 = (Math.PI * Math.pow(innerDiameterIn / 12, 2)) / 4;
  return gpm / 7.48052 / 60 / areaFt2;
}

/** Swamee–Jain explicit approximation of the Colebrook friction factor (turbulent, 5e3 < Re < 1e8). */
export function swameeJain(re: number, relRoughness: number) {
  return 0.25 / Math.pow(Math.log10(relRoughness / 3.7 + 5.74 / Math.pow(re, 0.9)), 2);
}

/**
 * Darcy–Weisbach head loss for water-like fluids (SI inputs).
 * hf = f (L/D) v²/(2g); Re = vD/ν. Laminar (Re < 2300) uses f = 64/Re.
 */
export function darcyWeisbach(opts: { flowM3s: number; diameterM: number; lengthM: number; roughnessM: number; kinematicViscosity: number; density: number }) {
  const { flowM3s, diameterM, lengthM, roughnessM, kinematicViscosity, density } = opts;
  if (!pos(flowM3s, diameterM, lengthM, kinematicViscosity, density) || !(roughnessM >= 0)) return null;
  const area = (Math.PI * diameterM * diameterM) / 4;
  const v = flowM3s / area;
  const re = (v * diameterM) / kinematicViscosity;
  const f = re < 2300 ? 64 / re : swameeJain(re, roughnessM / diameterM);
  const headM = f * (lengthM / diameterM) * (v * v) / (2 * 9.80665);
  const pressurePa = headM * density * 9.80665;
  return { velocity: v, reynolds: re, frictionFactor: f, regime: re < 2300 ? 'laminar' : re < 4000 ? 'transitional' : 'turbulent', headM, pressurePa };
}

/**
 * ASHRAE 62.2-2016 and later, total required whole-dwelling ventilation:
 * Qtot = 0.03 × Afloor + 7.5 × (Nbr + 1)   [CFM]
 * (Infiltration credit and the 62.2-2019 adjustments are not applied here.)
 */
export function ashrae622Ventilation(floorAreaFt2: number, bedrooms: number) {
  if (!pos(floorAreaFt2) || !(Number.isInteger(bedrooms) && bedrooms >= 0)) return null;
  return 0.03 * floorAreaFt2 + 7.5 * (bedrooms + 1);
}

/**
 * Moisture load from outdoor air: lb/h = 4.5 × CFM × ΔW / 7000, ΔW in grains/lb.
 * Returned as lb/day and pints/day.
 */
export function moistureLoad(cfm: number, deltaGrains: number) {
  if (!pos(cfm, deltaGrains)) return null;
  const lbPerHour = (MASS_FACTOR * cfm * deltaGrains) / GRAINS_PER_LB;
  return { lbPerHour, lbPerDay: lbPerHour * 24, pintsPerDay: (lbPerHour * 24) / LB_PER_PINT };
}

/**
 * ENERGY STAR room air conditioner sizing chart (area → BTU/h) with its published adjustments:
 * heavily shaded −10%, very sunny +10%, +600 BTU/h per occupant above two, +4,000 BTU/h if a kitchen.
 */
const ENERGY_STAR_ROOM_AC: [number, number][] = [
  [150, 5000], [250, 6000], [300, 7000], [350, 8000], [400, 9000], [450, 10000],
  [550, 12000], [700, 14000], [1000, 18000], [1200, 21000], [1400, 23000], [1500, 24000],
  [2000, 30000], [2500, 34000],
];
export function roomAcBtu(areaFt2: number, sun: 'shaded' | 'normal' | 'sunny', occupants: number, kitchen: boolean) {
  if (!pos(areaFt2) || !(occupants >= 1)) return null;
  const row = ENERGY_STAR_ROOM_AC.find(([max]) => areaFt2 <= max);
  if (!row) return { btuh: null as number | null, outOfRange: true };
  let btuh = row[1];
  if (sun === 'shaded') btuh *= 0.9;
  if (sun === 'sunny') btuh *= 1.1;
  if (occupants > 2) btuh += 600 * (occupants - 2);
  if (kitchen) btuh += 4000;
  return { btuh: Math.round(btuh), outOfRange: false };
}

/** Annual cooling energy and cost: kWh = (BTU/h × hours) / (SEER × 1000). */
export function seerSavings(capacityBtuh: number, hours: number, seerOld: number, seerNew: number, pricePerKwh: number) {
  if (!pos(capacityBtuh, hours, seerOld, seerNew, pricePerKwh)) return null;
  const kwhOld = (capacityBtuh * hours) / (seerOld * 1000);
  const kwhNew = (capacityBtuh * hours) / (seerNew * 1000);
  return { kwhOld, kwhNew, kwhSaved: kwhOld - kwhNew, costSaved: (kwhOld - kwhNew) * pricePerKwh };
}

/** Exact or defined conversion factors. */
export const UNITS = {
  btuhPerTon: 12000, // 1 ton of refrigeration = 12,000 BTU/h (definition)
  btuPerKwh: 3412.142, // 1 kWh = 3,412.142 BTU (IT)
  paPerInWc: 249.0889, // 1 in. w.c. at 60 °F = 249.0889 Pa
  m3hPerCfm: 1.699011,
  lsPerCfm: 0.4719474,
  gpmPerM3h: 4.402868,
  lpmPerGpm: 3.785412, // 1 US gallon = 3.785411784 L (exact)
  gpmPerCfs: 448.8312, // 1 ft³ = 7.480519 US gal; × 60 s/min
};
