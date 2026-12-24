import * as F from './formulas';
import type { Block } from '@/content/types';
import { TOOLS2 } from './tools2';

export type Input =
  | { id: string; label: string; kind: 'number'; unit?: string; default: number; min?: number; max?: number; step?: number; help?: string }
  | { id: string; label: string; kind: 'select'; default: string; options: { value: string; label: string }[]; help?: string }
  | { id: string; label: string; kind: 'checkbox'; default: boolean; help?: string };

export type Values = Record<string, number | string | boolean>;
export type Result = { primary: { label: string; value: string; unit?: string }; rows?: { label: string; value: string }[]; note?: string } | { error: string };

export type Tool = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  keyword: string;
  inputs: Input[];
  compute: (v: Values) => Result;
  formula: string[];
  explanation: string;
  example: string;
  assumptions: string[];
  references: string[];
  related: { href: string; label: string }[];
  /** Long-form guide shown under the calculator. */
  guide?: Block[];
  /** Key takeaways shown under the calculator. */
  keyPoints?: string[];
  faqs?: { q: string; a: string }[];
  /** Server-only page extras merged in tools.ts from content/tool-extras.ts (see the page standards). */
  where?: string;
  handSteps?: string[];
  steps?: string[];
  limitations?: string[];
  reviewed?: string;
  examples?: { title: string; scenario: string; values: Values; inputs: string[]; result: Result }[];
};

const n = (v: Values, k: string) => Number(v[k]);
const fmt = (x: number, d = 0) => x.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d });
const bad = { error: 'Enter a positive number in every field.' } as const;

const BASE_TOOLS: Tool[] = [
  {
    slug: 'cfm-calculator', keyword: 'cfm calculator', category: 'airflow-ducts',
    title: 'CFM Calculator: Room Airflow from ACH or Heat Load',
    h1: 'CFM Calculator: Room Airflow from ACH or Load',
    description: 'Calculate room airflow in CFM from room dimensions and air changes per hour, or from sensible heat load and supply-air temperature difference.',
    inputs: [
      { id: 'method', label: 'Method', kind: 'select', default: 'ach', options: [{ value: 'ach', label: 'Air changes per hour' }, { value: 'load', label: 'Sensible heat load' }] },
      { id: 'L', label: 'Room length', kind: 'number', unit: 'ft', default: 14, step: 0.5, help: 'ACH method' },
      { id: 'W', label: 'Room width', kind: 'number', unit: 'ft', default: 12, step: 0.5, help: 'ACH method' },
      { id: 'H', label: 'Ceiling height', kind: 'number', unit: 'ft', default: 8, step: 0.5, help: 'ACH method' },
      { id: 'ach', label: 'Air changes per hour', kind: 'number', unit: 'ACH', default: 6, step: 0.5, help: 'ACH method' },
      { id: 'q', label: 'Sensible heat load', kind: 'number', unit: 'Btu/h', default: 2600, step: 100, help: 'Load method' },
      { id: 'dt', label: 'Supply-air temperature difference', kind: 'number', unit: '°F', default: 20, step: 1, help: 'Load method' },
    ],
    compute: (v) => {
      if (v.method === 'load') {
        const c = F.cfmFromSensibleLoad(n(v, 'q'), n(v, 'dt'));
        return c === null ? bad : { primary: { label: 'Required airflow', value: fmt(c), unit: 'CFM' }, note: `${fmt(n(v, 'q'))} Btu/h ÷ (1.08 × ${n(v, 'dt')} °F)` };
      }
      const r = F.cfmFromAch(n(v, 'L'), n(v, 'W'), n(v, 'H'), n(v, 'ach'));
      return r === null ? bad : { primary: { label: 'Required airflow', value: fmt(r.cfm), unit: 'CFM' }, rows: [{ label: 'Room volume', value: `${fmt(r.volume)} ft³` }], note: `${fmt(r.volume)} ft³ × ${n(v, 'ach')} ACH ÷ 60` };
    },
    formula: ['CFM = (L × W × H × ACH) ÷ 60', 'CFM = Qs ÷ (1.08 × ΔT)'],
    explanation: 'Dividing by 60 converts air changes per hour into a per-minute flow. The 1.08 factor is the product of standard-air density (0.075 lb/ft³), specific heat (0.24 Btu/lb·°F) and 60 minutes per hour.',
    example: 'A 14 × 12 ft bedroom with an 8 ft ceiling holds 1,344 ft³. At 6 ACH: 1,344 × 6 ÷ 60 = 134 CFM. A 2,600 Btu/h sensible gain at a 20 °F supply-air difference needs 2,600 ÷ (1.08 × 20) = 120 CFM.',
    assumptions: ['Standard air at sea level and about 70 °F; the 1.08 factor drops roughly 3–4% per 1,000 ft of elevation.', 'ACH targets depend on room use and local code — this tool does not choose one for you.', 'For duct design, base room CFM on an ACCA Manual J room-by-room load.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 1: Psychrometrics', 'ACCA Manual J and Manual D'],
    related: [{ href: '/tools/air-changes-per-hour-calculator', label: 'Air Changes per Hour Calculator' }, { href: '/tools/duct-size-calculator', label: 'Duct Size Calculator' }, { href: '/airflow-ducts/duct-design/what-is-cfm', label: 'What Is CFM?' }],
  },
  {
    slug: 'air-changes-per-hour-calculator', keyword: 'air changes per hour calculator', category: 'ventilation',
    title: 'Air Changes per Hour (ACH) Calculator', h1: 'Air Changes per Hour (ACH) Calculator',
    description: 'Convert airflow in CFM and room volume into air changes per hour, or find the CFM needed for a target ACH.',
    inputs: [
      { id: 'cfm', label: 'Airflow', kind: 'number', unit: 'CFM', default: 150, step: 5 },
      { id: 'area', label: 'Floor area', kind: 'number', unit: 'ft²', default: 300, step: 10 },
      { id: 'h', label: 'Ceiling height', kind: 'number', unit: 'ft', default: 8, step: 0.5 },
    ],
    compute: (v) => {
      const vol = n(v, 'area') * n(v, 'h');
      const a = F.achFromCfm(n(v, 'cfm'), vol);
      return a === null ? bad : { primary: { label: 'Air changes per hour', value: fmt(a, 1), unit: 'ACH' }, rows: [{ label: 'Room volume', value: `${fmt(vol)} ft³` }, { label: 'Minutes per air change', value: fmt(60 / a, 1) }] };
    },
    formula: ['ACH = (CFM × 60) ÷ Volume'],
    explanation: 'One air change means a volume of air equal to the room passes through it. Real rooms never replace air perfectly; ACH describes dilution rate, not a full flush.',
    example: '150 CFM into a 300 ft² room with 8 ft ceilings (2,400 ft³): 150 × 60 ÷ 2,400 = 3.75 ACH.',
    assumptions: ['Uses supply (or exhaust) airflow, not infiltration measured by a blower door (ACH50 is a different metric).', 'Assumes well-mixed air.'],
    references: ['ASHRAE Standard 62.2, Ventilation and Acceptable Indoor Air Quality in Residential Buildings'],
    related: [{ href: '/tools/ventilation-rate-calculator', label: 'Ventilation Rate Calculator' }, { href: '/tools/cfm-calculator', label: 'CFM Calculator' }],
  },
  {
    slug: 'ventilation-rate-calculator', keyword: 'hrv calculator', category: 'ventilation',
    title: 'Ventilation Rate Calculator (ASHRAE 62.2 Whole-Dwelling)', h1: 'Whole-House Ventilation Rate Calculator (ASHRAE 62.2)',
    description: 'Estimate the continuous whole-dwelling mechanical ventilation rate for an ERV, HRV or exhaust system using the ASHRAE 62.2 total-ventilation equation.',
    inputs: [
      { id: 'area', label: 'Conditioned floor area', kind: 'number', unit: 'ft²', default: 2000, step: 50 },
      { id: 'br', label: 'Bedrooms', kind: 'number', unit: '', default: 3, step: 1, min: 0 },
    ],
    compute: (v) => {
      const q = F.ashrae622Ventilation(n(v, 'area'), Math.round(n(v, 'br')));
      return q === null ? { error: 'Enter floor area and a whole number of bedrooms.' } : { primary: { label: 'Total required ventilation', value: fmt(q), unit: 'CFM' }, rows: [{ label: 'Floor-area term (0.03 × A)', value: `${fmt(0.03 * n(v, 'area'), 1)} CFM` }, { label: 'Occupant term (7.5 × (Nbr + 1))', value: `${fmt(7.5 * (Math.round(n(v, 'br')) + 1), 1)} CFM` }], note: 'Before any infiltration credit.' };
    },
    formula: ['Qtot = 0.03 × Afloor + 7.5 × (Nbr + 1)'],
    explanation: 'ASHRAE 62.2 (2016 and later editions) sets a total ventilation rate from floor area and an occupant estimate of bedrooms plus one. The standard then allows an infiltration credit for some houses, which reduces the fan rate.',
    example: '2,000 ft², 3 bedrooms: 0.03 × 2,000 + 7.5 × 4 = 60 + 30 = 90 CFM continuous.',
    assumptions: ['No infiltration credit applied; a blower-door test is needed to claim one.', 'Your local code may adopt a different edition or the IRC table instead.'],
    references: ['ANSI/ASHRAE Standard 62.2-2016, Section 4.1.1'],
    related: [{ href: '/ventilation/erv-hrv/erv-vs-hrv', label: 'ERV vs HRV' }, { href: '/tools/air-changes-per-hour-calculator', label: 'ACH Calculator' }],
  },
  {
    slug: 'duct-size-calculator', keyword: 'duct size calculator', category: 'airflow-ducts',
    title: 'Duct Size Calculator (Equal-Friction Method)', h1: 'Duct Size Calculator: Round & Rectangular (Equal Friction)',
    description: 'Size a round duct from airflow and design friction rate, and check velocity — the same method as a ductulator.',
    inputs: [
      { id: 'cfm', label: 'Airflow', kind: 'number', unit: 'CFM', default: 400, step: 10 },
      { id: 'fr', label: 'Design friction rate', kind: 'number', unit: 'in. w.c./100 ft', default: 0.08, step: 0.01, help: 'From Manual D: ASP × 100 ÷ TEL' },
    ],
    compute: (v) => {
      const d = F.ductDiameterForFriction(n(v, 'cfm'), n(v, 'fr'));
      if (d === null) return bad;
      const up = [4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 36].find((x) => x >= d) ?? Math.ceil(d);
      const vel = F.roundDuctVelocity(n(v, 'cfm'), up)!;
      return { primary: { label: 'Calculated round diameter', value: fmt(d, 1), unit: 'in' }, rows: [{ label: 'Next standard round size', value: `${up} in` }, { label: `Velocity in ${up} in duct`, value: `${fmt(vel)} ft/min` }, { label: `Friction in ${up} in duct`, value: `${fmt(F.ductFrictionRate(n(v, 'cfm'), up)!, 3)} in. w.c./100 ft` }], note: vel > 900 ? 'Velocity is above ~900 ft/min; consider the next size up for a quiet residential branch.' : undefined };
    },
    formula: ['Δp/100 ft = 0.109136 × Q^1.9 ÷ D^5.02', 'D = (0.109136 × Q^1.9 ÷ Δp)^(1/5.02)', 'V = Q ÷ (πD²/4)'],
    explanation: 'The equal-friction method sizes every run for the same pressure loss per 100 ft. The equation is a curve fit of the ASHRAE friction chart for clean galvanized steel round duct at standard air conditions.',
    example: '400 CFM at 0.08 in. w.c./100 ft gives 10.3 in; the next common size, 12 in, runs about 510 ft/min at 0.037 in./100 ft.',
    assumptions: ['Galvanized sheet metal; flex duct, duct board and liners have higher friction — apply a correction or use the manufacturer chart.', 'Standard air, sea level.', 'Fittings are handled through total effective length (TEL), not here.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 21: Duct Design', 'ACCA Manual D, 3rd ed.'],
    related: [{ href: '/resources/duct-size-chart', label: 'Duct Size Chart' }, { href: '/tools/static-pressure-calculator', label: 'Static Pressure Calculator' }, { href: '/airflow-ducts/duct-design/cfm-per-ton', label: 'CFM per Ton' }],
  },
  {
    slug: 'static-pressure-calculator', keyword: 'pressure drop calculator', category: 'airflow-ducts',
    title: 'Static Pressure & Friction Rate Calculator', h1: 'Static Pressure Calculator: TESP & Design Friction Rate',
    description: 'Add supply and return static readings into total external static pressure, and compute the Manual D friction rate from available static pressure and TEL.',
    inputs: [
      { id: 'sup', label: 'Supply static (after coil)', kind: 'number', unit: 'in. w.c.', default: 0.48, step: 0.01 },
      { id: 'ret', label: 'Return static (before filter)', kind: 'number', unit: 'in. w.c.', default: -0.32, step: 0.01 },
      { id: 'rated', label: 'Equipment rated ESP', kind: 'number', unit: 'in. w.c.', default: 0.5, step: 0.05 },
      { id: 'asp', label: 'Available static for ducts (ASP)', kind: 'number', unit: 'in. w.c.', default: 0.2, step: 0.01 },
      { id: 'tel', label: 'Total effective length (TEL)', kind: 'number', unit: 'ft', default: 250, step: 5 },
    ],
    compute: (v) => {
      const t = F.totalExternalStatic(n(v, 'sup'), n(v, 'ret'));
      const fr = F.designFrictionRate(n(v, 'asp'), n(v, 'tel'));
      if (t === null || fr === null) return bad;
      const rated = n(v, 'rated');
      const pct = Number.isFinite(rated) && rated > 0 ? (t / rated) * 100 : NaN;
      const rows = [...(Number.isFinite(pct) ? [{ label: 'Percent of rated ESP', value: `${fmt(pct)}%` }] : []), { label: 'Design friction rate', value: `${fmt(fr, 3)} in. w.c./100 ft` }];
      return { primary: { label: 'Total external static pressure', value: fmt(t, 2), unit: 'in. w.c.' }, rows, note: pct > 100 ? 'Measured TESP exceeds the rating; read actual CFM from the blower table and look for restrictions.' : !Number.isFinite(pct) ? 'Enter the equipment’s rated ESP from its nameplate to compare.' : undefined };
    },
    formula: ['TESP = |Psupply| + |Preturn|', 'Friction rate = (ASP × 100) ÷ TEL'],
    explanation: 'TESP is the total resistance outside the blower cabinet. Manual D subtracts component losses (coil, filter, grilles) from the blower’s rated pressure to get ASP, then spreads it over the longest effective run.',
    example: '+0.48 and −0.32 in. w.c. give 0.80 in. w.c. — 160% of a 0.5 in. rating. 0.20 in. ASP over 250 ft TEL gives 0.08 in./100 ft.',
    assumptions: ['Readings taken with a clean filter at the fan speed being evaluated.', 'Port placement determines which components are included; see the guide.'],
    references: ['ACCA Manual D', 'Equipment installation manual blower performance table'],
    related: [{ href: '/airflow-ducts/static-pressure/external-static-pressure', label: 'External Static Pressure Guide' }, { href: '/tools/duct-size-calculator', label: 'Duct Size Calculator' }],
  },
  {
    slug: 'btu-calculator', keyword: 'btu calculator', category: 'heating-cooling',
    title: 'BTU Calculator for Room Air Conditioners (ENERGY STAR Method)', h1: 'BTU Calculator: Room AC Size by Square Footage',
    description: 'Estimate room air conditioner capacity from floor area using the ENERGY STAR sizing chart and its sun, occupancy and kitchen adjustments.',
    inputs: [
      { id: 'area', label: 'Room floor area', kind: 'number', unit: 'ft²', default: 400, step: 10 },
      { id: 'sun', label: 'Sun exposure', kind: 'select', default: 'normal', options: [{ value: 'shaded', label: 'Heavily shaded' }, { value: 'normal', label: 'Average' }, { value: 'sunny', label: 'Very sunny' }] },
      { id: 'occ', label: 'Regular occupants', kind: 'number', unit: 'people', default: 2, step: 1, min: 1 },
      { id: 'kit', label: 'Room is a kitchen', kind: 'checkbox', default: false },
    ],
    compute: (v) => {
      const r = F.roomAcBtu(n(v, 'area'), v.sun as 'shaded' | 'normal' | 'sunny', n(v, 'occ'), Boolean(v.kit));
      if (r === null) return bad;
      if (r.outOfRange || r.btuh === null) return { error: 'The ENERGY STAR chart covers rooms up to 2,500 ft². Larger spaces need a Manual J load calculation.' };
      return { primary: { label: 'Recommended capacity', value: fmt(r.btuh), unit: 'BTU/h' }, rows: [{ label: 'In tons', value: fmt(r.btuh / F.UNITS.btuhPerTon, 2) }] };
    },
    formula: ['Base BTU/h from area chart', '× 0.9 shaded · × 1.1 sunny', '+ 600 BTU/h per occupant over 2', '+ 4,000 BTU/h for a kitchen'],
    explanation: 'This is a room-unit rule of thumb published by ENERGY STAR. It is not a whole-house load calculation and should not be used to size central systems.',
    example: '400 ft² with normal sun and 2 occupants (the default inputs): 9,000 BTU/h. The same room very sunny with 3 occupants: 9,000 × 1.1 + 600 = 10,500 BTU/h.',
    assumptions: ['Typical 8 ft ceilings and average insulation.', 'Central AC and heat pumps must be sized with ACCA Manual J.'],
    references: ['ENERGY STAR, Room Air Conditioner sizing guidance'],
    related: [{ href: '/heating-cooling/sizing-costs/ac-tonnage', label: 'AC Tonnage Explained' }, { href: '/tools/hvac-unit-converter', label: 'BTU to Tons Converter' }],
  },
  {
    slug: 'dehumidifier-size-calculator', keyword: 'how to choose a dehumidifier', category: 'climate-moisture',
    title: 'Dehumidifier Size Calculator (Pints per Day)', h1: 'Dehumidifier Size Calculator: Pints per Day from Moisture Load',
    description: 'Estimate a dehumidifier’s required capacity from outdoor-air infiltration and the humidity-ratio difference, in pints per day.',
    inputs: [
      { id: 'cfm', label: 'Outdoor air entering (infiltration + ventilation)', kind: 'number', unit: 'CFM', default: 50, step: 5 },
      { id: 'wo', label: 'Outdoor humidity ratio', kind: 'number', unit: 'gr/lb', default: 120, step: 1, help: 'e.g., 85 °F / 65% RH ≈ 120 gr/lb' },
      { id: 'wi', label: 'Target indoor humidity ratio', kind: 'number', unit: 'gr/lb', default: 64, step: 1, help: '70 °F / 50% RH ≈ 55 gr/lb; 75 °F / 50% ≈ 64' },
    ],
    compute: (v) => {
      const m = F.moistureLoad(n(v, 'cfm'), n(v, 'wo') - n(v, 'wi'));
      if (m === null) return { error: 'Outdoor humidity ratio must be higher than the indoor target.' };
      return { primary: { label: 'Moisture removal needed', value: fmt(m.pintsPerDay, 0), unit: 'pints/day' }, rows: [{ label: 'Moisture load', value: `${fmt(m.lbPerHour, 2)} lb/h` }], note: 'Rated capacities (DOE 2019 test at 65 °F / 60% RH) are lower than older 80 °F ratings; compare like with like.' };
    },
    formula: ['lb/h = 4.5 × CFM × (Wout − Win) ÷ 7,000', 'pints/day = lb/h × 24 ÷ 1.04'],
    explanation: '4.5 converts CFM of standard air into pounds per hour; dividing grains by 7,000 converts to pounds of water. Internal sources (people, wet foundations) add to this and are not included.',
    example: '50 CFM with outdoor air at 120 gr/lb and a 64 gr/lb target: 4.5 × 50 × 56 ÷ 7,000 = 1.8 lb/h ≈ 42 pints/day.',
    assumptions: ['Infiltration CFM is an estimate unless measured.', 'Excludes moisture from slabs, walls, occupants and cooking.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 1 (humidity ratio)', 'US DOE dehumidifier test procedure, 10 CFR 430 Appendix X1'],
    related: [{ href: '/climate-moisture/dehumidifiers/basement-dehumidifier', label: 'Basement Dehumidifiers' }, { href: '/climate-moisture/humidity/ideal-indoor-humidity', label: 'Ideal Indoor Humidity' }],
  },
  {
    slug: 'flow-rate-calculator', keyword: 'flow rate calculator', category: 'airflow-ducts',
    title: 'Flow Rate Calculator (Q = A × V)', h1: 'Volumetric Flow Rate Calculator',
    description: 'Calculate volumetric flow rate from cross-sectional area and velocity, with results in CFM, gpm and m³/h.',
    inputs: [
      { id: 'a', label: 'Cross-sectional area', kind: 'number', unit: 'ft²', default: 0.785, step: 0.01 },
      { id: 'v', label: 'Average velocity', kind: 'number', unit: 'ft/min', default: 600, step: 10 },
    ],
    compute: (v) => {
      const r = F.flowRate(n(v, 'a'), n(v, 'v'));
      return r === null ? bad : { primary: { label: 'Flow rate', value: fmt(r.cfm, 1), unit: 'ft³/min' }, rows: [{ label: 'Equivalent US gpm (liquids)', value: fmt(r.gpm, 1) }, { label: 'Cubic meters per hour', value: fmt(r.m3h, 1) }] };
    },
    formula: ['Q = A × V'],
    explanation: 'Volumetric flow is area times mean velocity. In ducts, measure velocity at several traverse points and average them rather than using a single centerline reading.',
    example: 'A 12 in round duct (0.785 ft²) at 600 ft/min carries 471 CFM.',
    assumptions: ['Uses mean velocity across the section.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 36: Measurement and Instruments'],
    related: [{ href: '/tools/air-velocity-calculator', label: 'Velocity Calculator' }, { href: '/tools/hvac-unit-converter', label: 'Unit Converter' }],
  },
  {
    slug: 'air-velocity-calculator', keyword: 'pipe velocity calculator', category: 'airflow-ducts',
    title: 'Air & Pipe Velocity Calculator', h1: 'Duct and Pipe Velocity Calculator',
    description: 'Find air velocity in a round duct from CFM and diameter, or water velocity in a pipe from gpm and inside diameter.',
    inputs: [
      { id: 'mode', label: 'Fluid', kind: 'select', default: 'air', options: [{ value: 'air', label: 'Air in a round duct' }, { value: 'water', label: 'Water in a pipe' }] },
      { id: 'q', label: 'Flow (CFM for air, gpm for water)', kind: 'number', default: 400, step: 1 },
      { id: 'd', label: 'Inside diameter', kind: 'number', unit: 'in', default: 10, step: 0.25 },
    ],
    compute: (v) => {
      if (v.mode === 'water') {
        const fps = F.pipeVelocity(n(v, 'q'), n(v, 'd'));
        return fps === null ? bad : { primary: { label: 'Water velocity', value: fmt(fps, 2), unit: 'ft/s' }, note: fps > 8 ? 'Above ~8 ft/s risks noise and erosion in copper hydronic piping.' : undefined };
      }
      const fpm = F.roundDuctVelocity(n(v, 'q'), n(v, 'd'));
      return fpm === null ? bad : { primary: { label: 'Air velocity', value: fmt(fpm), unit: 'ft/min' }, rows: [{ label: 'Velocity pressure (standard air)', value: `${fmt(Math.pow(fpm / 4005, 2), 3)} in. w.c.` }] };
    },
    formula: ['V = Q ÷ A', 'Air: A = πD²/4 ÷ 144 (ft²)', 'VP = (V ÷ 4005)²'],
    explanation: 'Velocity sets noise and velocity pressure. 4005 is the standard-air constant relating velocity (ft/min) to velocity pressure (in. w.c.).',
    example: '400 CFM in a 10 in duct: 400 ÷ 0.545 ft² ≈ 733 ft/min.',
    assumptions: ['Standard air density 0.075 lb/ft³ for velocity pressure.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 21'],
    related: [{ href: '/tools/flow-rate-calculator', label: 'Flow Rate Calculator' }, { href: '/tools/duct-size-calculator', label: 'Duct Size Calculator' }],
  },
  {
    slug: 'pipe-volume-calculator', keyword: 'pipe volume calculator', category: 'airflow-ducts',
    title: 'Pipe Volume Calculator', h1: 'Pipe Volume Calculator: Gallons and Cubic Feet',
    description: 'Calculate the internal volume of a pipe or hydronic loop from inside diameter and length.',
    inputs: [
      { id: 'd', label: 'Inside diameter', kind: 'number', unit: 'in', default: 2, step: 0.125 },
      { id: 'l', label: 'Length', kind: 'number', unit: 'ft', default: 100, step: 1 },
    ],
    compute: (v) => {
      const r = F.pipeVolume(n(v, 'd'), n(v, 'l'));
      return r === null ? bad : { primary: { label: 'Internal volume', value: fmt(r.gallons, 2), unit: 'US gal' }, rows: [{ label: 'Cubic feet', value: fmt(r.ft3, 3) }, { label: 'Liters', value: fmt(r.liters, 1) }] };
    },
    formula: ['V = π × (D/12)² ÷ 4 × L', 'gal = ft³ × 7.48052'],
    explanation: 'Use the actual inside diameter for the pipe type and schedule, not the nominal size — 1 in Type L copper is 1.025 in ID, for example.',
    example: '2 in ID × 100 ft = 2.18 ft³ = 16.3 gal.',
    assumptions: ['Straight pipe; add fittings, boiler and emitter volumes separately for glycol fill.'],
    references: ['Copper Development Association tube dimension tables', 'ASTM B88'],
    related: [{ href: '/tools/air-velocity-calculator', label: 'Pipe Velocity Calculator' }],
  },
  {
    slug: 'darcy-weisbach-calculator', keyword: 'darcy weisbach equation', category: 'airflow-ducts',
    title: 'Darcy–Weisbach Friction Loss Calculator', h1: 'Darcy–Weisbach Pipe Friction Loss Calculator',
    description: 'Calculate Reynolds number, friction factor (Swamee–Jain) and head loss for water in a pipe with the Darcy–Weisbach equation.',
    inputs: [
      { id: 'gpm', label: 'Flow', kind: 'number', unit: 'gpm', default: 10, step: 0.5 },
      { id: 'd', label: 'Inside diameter', kind: 'number', unit: 'in', default: 1.025, step: 0.001 },
      { id: 'l', label: 'Pipe length', kind: 'number', unit: 'ft', default: 100, step: 1 },
      { id: 'mat', label: 'Material', kind: 'select', default: 'copper', options: [{ value: 'copper', label: 'Copper / drawn tubing (ε = 0.0015 mm)' }, { value: 'pex', label: 'PEX / plastic (ε = 0.007 mm)' }, { value: 'steel', label: 'Commercial steel (ε = 0.045 mm)' }] },
      { id: 't', label: 'Water temperature', kind: 'select', default: '60', options: [{ value: '40', label: '40 °F' }, { value: '60', label: '60 °F' }, { value: '140', label: '140 °F' }, { value: '180', label: '180 °F' }] },
    ],
    compute: (v) => {
      const eps = { copper: 1.5e-6, pex: 7e-6, steel: 4.5e-5 }[v.mat as 'copper' | 'pex' | 'steel'];
      const nu = { '40': 1.54e-6, '60': 1.12e-6, '140': 0.474e-6, '180': 0.352e-6 }[v.t as '40'] ;
      const rho = { '40': 999.9, '60': 999.0, '140': 983.2, '180': 970.2 }[v.t as '40'];
      const r = F.darcyWeisbach({ flowM3s: n(v, 'gpm') * 6.30902e-5, diameterM: n(v, 'd') * 0.0254, lengthM: n(v, 'l') * 0.3048, roughnessM: eps, kinematicViscosity: nu, density: rho });
      if (r === null) return bad;
      const headFt = r.headM / 0.3048;
      return { primary: { label: 'Head loss', value: fmt(headFt, 2), unit: 'ft of water' }, rows: [{ label: 'Head loss per 100 ft', value: `${fmt((headFt / n(v, 'l')) * 100, 2)} ft` }, { label: 'Pressure drop', value: `${fmt(r.pressurePa / 6894.76, 2)} psi` }, { label: 'Velocity', value: `${fmt(r.velocity / 0.3048, 2)} ft/s` }, { label: 'Reynolds number', value: fmt(r.reynolds) }, { label: 'Friction factor f', value: fmt(r.frictionFactor, 4) }, { label: 'Flow regime', value: r.regime }] };
    },
    formula: ['hf = f × (L/D) × v² ÷ 2g', 'Re = vD ÷ ν', 'f = 0.25 ÷ [log₁₀(ε/3.7D + 5.74/Re^0.9)]²  (turbulent)', 'f = 64 ÷ Re  (laminar)'],
    explanation: 'Darcy–Weisbach is valid for any Newtonian fluid. The Swamee–Jain equation solves the Colebrook relation explicitly, within about 1% for 5,000 < Re < 10⁸.',
    example: '10 gpm through 100 ft of 1 in Type L copper (1.025 in ID) at 60 °F: about 3.9 ft/s and 6.6 ft of head (2.9 psi).',
    assumptions: ['Water properties at the selected temperature; glycol mixes have higher viscosity.', 'Straight pipe only — add fitting equivalent lengths to L.', 'Transitional flow (2,300–4,000) is uncertain.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 22: Pipe Design', 'Swamee & Jain (1976), J. Hydraulics Div., ASCE'],
    related: [{ href: '/tools/air-velocity-calculator', label: 'Pipe Velocity Calculator' }, { href: '/tools/pipe-volume-calculator', label: 'Pipe Volume Calculator' }],
  },
  {
    slug: 'hvac-unit-converter', keyword: 'btu to tons', category: 'hvac-equipment',
    title: 'HVAC Unit Converter: BTU to Tons, Pa, CFM, GPM to L/min', h1: 'HVAC Unit Converter',
    description: 'Convert BTU/h to tons and kW, inches of water column to pascals, CFM to m³/h and L/s, and water flow between gpm, L/min and cubic feet per second.',
    inputs: [
      { id: 'kind', label: 'Convert', kind: 'select', default: 'btu', options: [{ value: 'btu', label: 'BTU/h → tons, kW' }, { value: 'ton', label: 'Tons → BTU/h, kW' }, { value: 'inwc', label: 'in. w.c. → Pa' }, { value: 'pa', label: 'Pa → in. w.c.' }, { value: 'cfm', label: 'CFM → m³/h, L/s' }, { value: 'm3h', label: 'm³/h → CFM, gpm' }, { value: 'gpm', label: 'gpm → L/min, m³/h, ft³/s' }, { value: 'lpm', label: 'L/min → gpm' }, { value: 'cfs', label: 'ft³/s (cfs) → gpm' }] },
      { id: 'x', label: 'Value', kind: 'number', default: 36000, step: 1 },
    ],
    compute: (v) => {
      const x = n(v, 'x');
      if (!(Number.isFinite(x) && x > 0)) return bad;
      const U = F.UNITS;
      switch (v.kind) {
        case 'ton': return { primary: { label: 'BTU/h', value: fmt(x * U.btuhPerTon) }, rows: [{ label: 'kW', value: fmt((x * U.btuhPerTon) / U.btuPerKwh, 2) }] };
        case 'inwc': return { primary: { label: 'Pascals', value: fmt(x * U.paPerInWc, 1), unit: 'Pa' } };
        case 'pa': return { primary: { label: 'Inches of water column', value: fmt(x / U.paPerInWc, 3), unit: 'in. w.c.' } };
        case 'cfm': return { primary: { label: 'Cubic meters per hour', value: fmt(x * U.m3hPerCfm, 1), unit: 'm³/h' }, rows: [{ label: 'Liters per second', value: fmt(x * U.lsPerCfm, 1) }] };
        case 'm3h': return { primary: { label: 'CFM', value: fmt(x / U.m3hPerCfm, 1) }, rows: [{ label: 'US gpm (liquid)', value: fmt(x * U.gpmPerM3h, 2) }] };
        case 'gpm': return { primary: { label: 'Liters per minute', value: fmt(x * U.lpmPerGpm, 2), unit: 'L/min' }, rows: [{ label: 'Cubic meters per hour', value: fmt(x / U.gpmPerM3h, 3) }, { label: 'Cubic feet per second', value: fmt(x / U.gpmPerCfs, 4) }] };
        case 'lpm': return { primary: { label: 'US gallons per minute', value: fmt(x / U.lpmPerGpm, 2), unit: 'gpm' }, rows: [{ label: 'Cubic meters per hour', value: fmt(x * 0.06, 3) }] };
        case 'cfs': return { primary: { label: 'US gallons per minute', value: fmt(x * U.gpmPerCfs, 1), unit: 'gpm' }, rows: [{ label: 'Liters per second', value: fmt(x * 28.31685, 2) }] };
        default: return { primary: { label: 'Tons of refrigeration', value: fmt(x / U.btuhPerTon, 2), unit: 'tons' }, rows: [{ label: 'kW', value: fmt(x / U.btuPerKwh, 2) }] };
      }
    },
    formula: ['1 ton = 12,000 BTU/h', '1 kW = 3,412.14 BTU/h', '1 in. w.c. = 249.09 Pa', '1 CFM = 1.699 m³/h = 0.4719 L/s', '1 gpm = 3.785 L/min; 1 ft³/s = 448.8 gpm'],
    explanation: 'A ton of refrigeration is the heat absorbed by melting one short ton of ice in 24 hours, defined as 12,000 BTU/h.',
    example: '36,000 BTU/h = 3 tons = 10.55 kW.',
    assumptions: ['in. w.c. referenced to water at 60 °F.', 'gpm means US gallons per minute (1 US gal = 3.785411784 L); an imperial gallon is 4.546 L.'],
    references: ['NIST Special Publication 811, Guide for the Use of SI'],
    related: [{ href: '/heating-cooling/hvac-basics/what-is-btu', label: 'What Is a BTU?' }, { href: '/tools/btu-calculator', label: 'BTU Calculator' }],
  },
  {
    slug: 'seer-savings-calculator', keyword: 'seer savings calculator', category: 'heating-cooling',
    title: 'SEER2 Energy Savings Calculator', h1: 'SEER2 Savings Calculator: Cooling Cost Comparison',
    description: 'Compare the annual cooling energy and cost of two air conditioners or heat pumps by SEER2 rating.',
    inputs: [
      { id: 'cap', label: 'Cooling capacity', kind: 'number', unit: 'BTU/h', default: 36000, step: 1000 },
      { id: 'hrs', label: 'Full-load cooling hours per year', kind: 'number', unit: 'h', default: 1200, step: 50, help: 'Varies widely by climate' },
      { id: 'old', label: 'Current SEER2', kind: 'number', default: 10, step: 0.5 },
      { id: 'new', label: 'New SEER2', kind: 'number', default: 16, step: 0.5 },
      { id: 'rate', label: 'Electricity price', kind: 'number', unit: '$/kWh', default: 0.17, step: 0.01 },
    ],
    compute: (v) => {
      const r = F.seerSavings(n(v, 'cap'), n(v, 'hrs'), n(v, 'old'), n(v, 'new'), n(v, 'rate'));
      return r === null ? bad : { primary: { label: 'Estimated annual savings', value: `$${fmt(r.costSaved)}` }, rows: [{ label: 'Current system', value: `${fmt(r.kwhOld)} kWh/yr` }, { label: 'New system', value: `${fmt(r.kwhNew)} kWh/yr` }, { label: 'Energy saved', value: `${fmt(r.kwhSaved)} kWh/yr` }] };
    },
    formula: ['kWh/yr = (BTU/h × hours) ÷ (SEER2 × 1,000)'],
    explanation: 'SEER2 is seasonal BTU of cooling per watt-hour under the 2023 DOE test procedure. Older SEER ratings are roughly 4–5% higher than SEER2 for the same equipment, so convert before comparing.',
    example: '36,000 BTU/h × 1,200 h: SEER2 10 uses 4,320 kWh; SEER2 16 uses 2,700 kWh — 1,620 kWh saved, $275 at $0.17/kWh.',
    assumptions: ['Equivalent full-load hours are a simplification; real savings depend on installation, airflow and duct losses.', 'Use your actual utility rate including delivery charges.'],
    references: ['US DOE, 10 CFR 430 Subpart B, Appendix M1 (SEER2)'],
    related: [{ href: '/heating-cooling/hvac-basics/efficiency-ratings', label: 'SEER2, EER2 & HSPF2 Explained' }],
  },
];

/**
 * Calculator definitions only (inputs, formulas, short text). Kept free of the long-form
 * guides so the browser bundle for each calculator stays small; see tools.ts for the full pages.
 */
export const CALC_TOOLS: Tool[] = [...BASE_TOOLS, ...TOOLS2];
export const calcBySlug = (slug: string) => CALC_TOOLS.find((t) => t.slug === slug);
export const defaults = (t: Tool): Values => Object.fromEntries(t.inputs.map((i) => [i.id, i.default]));

/** Help text that names a method or shape doubles as a visibility rule: the field shows only for that choice. */
const SHOW_WHEN: Record<string, [string, string]> = {
  'ACH method': ['method', 'ach'], 'Load method': ['method', 'load'], 'Box or room': ['shape', 'box'], Cylinder: ['shape', 'cylinder'],
};
export const isRuleHelp = (help?: string) => Boolean(help && SHOW_WHEN[help]);
export const showWhen = (help?: string): [string, string] | undefined => (help ? SHOW_WHEN[help] : undefined);
export const visibleInputs = (t: Tool, v: Values) => t.inputs.filter((i) => {
  const rule = i.help ? SHOW_WHEN[i.help] : undefined;
  return !rule || !(rule[0] in v) || v[rule[0]] === rule[1];
});

/** Optional fields say so in their label and may be left blank. */
export const isOptional = (i: Input) => /\(optional\)/i.test(i.label);

/**
 * Field-level validation shown next to each input. Quantities that cannot be zero or negative (areas, lengths,
 * airflow, ratings, prices) must be above zero; temperatures and static pressures may be negative.
 */
export function fieldError(i: Input, raw: number | string | boolean | undefined): string | null {
  if (i.kind !== 'number') return null;
  const x = Number(raw);
  if (raw === '' || raw === undefined || Number.isNaN(x)) return isOptional(i) ? null : 'Enter a number.';
  if (!Number.isFinite(x)) return 'Enter a finite number.';
  if (i.min !== undefined && x < i.min) return `Must be ${i.min.toLocaleString('en-US')} or more.`;
  if (i.max !== undefined && x > i.max) return `Must be ${i.max.toLocaleString('en-US')} or less.`;
  const canBeNegative = /°|in\. w\.c\.$/.test(i.unit ?? '') || i.default <= 0;
  if (i.min === undefined && !canBeNegative && x <= 0) return 'Must be greater than zero.';
  return null;
}

export function validate(t: Tool, v: Values): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of visibleInputs(t, v)) { const e = fieldError(i, v[i.id]); if (e) out[i.id] = e; }
  return out;
}

/** Plain-text summary of one calculation: inputs used and every result line. Used by Copy, Print and PDF. */
export function resultLines(t: Tool, v: Values, r: Result): { inputs: string[]; results: string[] } {
  const inputs = visibleInputs(t, v).map((i) => {
    const val = v[i.id];
    if (i.kind === 'select') return `${i.label}: ${i.options.find((o) => o.value === val)?.label ?? String(val)}`;
    if (i.kind === 'checkbox') return `${i.label}: ${val ? 'Yes' : 'No'}`;
    const num = Number(val);
    return `${i.label}: ${Number.isFinite(num) ? num.toLocaleString('en-US', { maximumFractionDigits: 6 }) : '(blank)'}${i.unit && Number.isFinite(num) ? ` ${i.unit}` : ''}`;
  });
  if ('error' in r) return { inputs, results: [r.error] };
  return { inputs, results: [`${r.primary.label}: ${r.primary.value}${r.primary.unit ? ` ${r.primary.unit}` : ''}`, ...(r.rows ?? []).map((x) => `${x.label}: ${x.value}`), ...(r.note ? [`Note: ${r.note}`] : [])] };
}
