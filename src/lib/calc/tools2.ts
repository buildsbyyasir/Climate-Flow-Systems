import type { Tool, Values, Result } from './catalog';
import * as G from './formulas2';

const n = (v: Values, k: string) => Number(v[k]);
const fmt = (x: number, d = 0) => x.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d });
const bad = { error: 'Enter valid positive numbers in every field.' } as const;

export const TOOLS2: Tool[] = [
  {
    slug: 'heat-loss-calculator', keyword: 'heat loss calculator', category: 'heating-cooling',
    title: 'Heat Loss Calculator: Room-by-Room Heating Load', h1: 'Heat Loss Calculator (Room by Room)',
    description: 'Estimate a room’s or home’s design heat loss from wall, window and ceiling areas, R-values, air leakage and design temperatures, with each loss shown separately.',
    inputs: [
      { id: 'walls', label: 'Exterior wall area (gross)', kind: 'number', unit: 'ft²', default: 1200, step: 10 },
      { id: 'wallR', label: 'Wall assembly R-value', kind: 'number', unit: 'h·ft²·°F/Btu', default: 13, step: 0.5, help: 'Whole assembly, not just cavity insulation' },
      { id: 'windows', label: 'Window and door area', kind: 'number', unit: 'ft²', default: 200, step: 5 },
      { id: 'windowU', label: 'Window U-factor', kind: 'number', unit: 'Btu/h·ft²·°F', default: 0.3, step: 0.01, help: 'From the NFRC label' },
      { id: 'ceiling', label: 'Ceiling area under attic', kind: 'number', unit: 'ft²', default: 1000, step: 10 },
      { id: 'ceilingR', label: 'Ceiling R-value', kind: 'number', unit: 'h·ft²·°F/Btu', default: 38, step: 1 },
      { id: 'volume', label: 'Conditioned volume', kind: 'number', unit: 'ft³', default: 8000, step: 100 },
      { id: 'ach', label: 'Natural air changes per hour', kind: 'number', unit: 'ACH', default: 0.5, step: 0.05, help: 'Tight ≈ 0.2–0.35, average ≈ 0.5, leaky ≈ 0.8–1.0+' },
      { id: 'in', label: 'Indoor design temperature', kind: 'number', unit: '°F', default: 70, step: 1 },
      { id: 'out', label: 'Outdoor design temperature (99%)', kind: 'number', unit: '°F', default: 10, step: 1, help: 'ACCA Manual J / ASHRAE climatic data' },
    ],
    compute: (v) => {
      const r = G.heatLoss({ walls: n(v, 'walls'), wallR: n(v, 'wallR'), windows: n(v, 'windows'), windowU: n(v, 'windowU'), ceiling: n(v, 'ceiling'), ceilingR: n(v, 'ceilingR'), volume: n(v, 'volume'), ach: n(v, 'ach'), indoorF: n(v, 'in'), outdoorF: n(v, 'out') });
      if (r === null) return { error: 'Check that indoor temperature is above outdoor and every R-value, U-factor and volume is positive.' };
      const pct = (x: number) => `${fmt(x)} Btu/h (${fmt((x / r.total) * 100)}%)`;
      return { primary: { label: 'Design heat loss', value: fmt(r.total), unit: 'Btu/h' }, rows: [{ label: 'Walls', value: pct(r.wall) }, { label: 'Windows & doors', value: pct(r.window) }, { label: 'Ceiling', value: pct(r.ceiling) }, { label: 'Air leakage', value: pct(r.infiltration) }, { label: 'In kW', value: fmt(r.total / 3412.14, 2) }], note: 'Excludes floors, basements, slab edges and duct losses; add them for a complete load.' };
    },
    formula: ['Q = (A ÷ R) × ΔT   for each opaque surface', 'Q = U × A × ΔT   for windows and doors', 'Q_inf = 0.018 × ACH × Volume × ΔT'],
    explanation: 'Conduction through each surface is its area divided by its R-value, times the indoor–outdoor temperature difference. Air leakage carries heat out at 0.018 Btu per cubic foot per °F (0.075 lb/ft³ × 0.24 Btu/lb·°F). Summing every part at the 99% winter design temperature gives the design heat loss your heating system must meet.',
    example: '1,200 ft² of R-13 walls with 200 ft² of U-0.30 windows, a 1,000 ft² R-38 ceiling and 8,000 ft³ at 0.5 ACH, from 70 °F to 10 °F: walls 4,615 + windows 3,600 + ceiling 1,579 + leakage 4,320 = 14,114 Btu/h.',
    assumptions: ['Steady-state at design temperatures; no solar or internal gains credited (conservative for heating).', 'Assembly R-values should include framing, sheathing and air films; cavity insulation alone overstates R.', 'This is an estimate, not a substitute for a full ACCA Manual J calculation.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 18: Nonresidential Cooling and Heating Load Calculations and Chapter 17 (residential)', 'ACCA Manual J, 8th ed.', 'NFRC window labels for U-factor'],
    related: [{ href: '/tools/r-value-calculator', label: 'R-Value Calculator' }, { href: '/heating-cooling/sizing-costs/manual-j-load-calculation', label: 'Manual J Explained' }, { href: '/tools/btu-calculator', label: 'BTU Calculator' }, { href: '/heating-cooling/furnaces/what-is-a-furnace', label: 'What Is a Furnace?' }],
    guide: [
      { type: 'h2', id: 'where-heat-goes', text: 'Where a house loses heat' },
      { type: 'p', text: 'Heat leaves by conduction through walls, windows, doors, ceilings and floors, and by air leakage when cold outdoor air replaces warm indoor air. In many older homes air leakage and windows together account for half or more of the design load, which is why air sealing often reduces heating needs more than adding wall insulation.' },
      { type: 'table', head: ['Component', 'Typical R or U', 'Notes'], rows: [
        ['2×4 wall, R-13 batts, whole assembly', 'R-11 to R-12 effective', 'Framing bridges the insulation'],
        ['2×6 wall, R-21 batts, whole assembly', 'R-16 to R-18 effective', 'Higher with exterior foam'],
        ['Attic, R-38 to R-60 blown', 'R-38 to R-60', 'Check depth and coverage at eaves'],
        ['Double-pane low-e window', 'U-0.25 to U-0.35', 'Read the NFRC label'],
        ['Single-pane window', 'U ≈ 1.0', 'Roughly 3–4× the loss of modern glazing'],
      ] },
      { type: 'h2', id: 'design-temp', text: 'Choosing design temperatures' },
      { type: 'p', text: 'Use the 99% heating design dry-bulb for your location — the temperature that is exceeded 99% of hours in a typical year — from ACCA Manual J Table 1A or ASHRAE climatic design data. Using the record low oversizes equipment. Indoor design is normally 70 °F.' },
      { type: 'h2', id: 'room', text: 'Doing it room by room' },
      { type: 'ol', items: [
        'Measure each room’s exterior wall length and height, window and door sizes, and any ceiling below an attic.',
        'Run the calculator for each room with its own areas and the whole-house air leakage share (room volume × ACH).',
        'Sum rooms for the whole-house load; size equipment to that total and room airflow to each room’s share.',
      ] },
      { type: 'callout', tone: 'note', title: 'Why it matters', text: 'Equipment sized to a calculated load runs longer, steadier cycles. Oversized furnaces and heat pumps short-cycle, waste energy and leave rooms uneven.' },
    ],
    faqs: [
      { q: 'How many BTU per square foot for heating?', a: 'There is no fixed figure; it ranges from under 15 to over 50 Btu/h per ft² depending on insulation, windows, air tightness and climate. Calculate it.' },
      { q: 'Should I include solar gain?', a: 'Not for heating design. Design heat loss assumes a cold, dark night so the system can meet the worst case.' },
    ],
  },
  {
    slug: 'dew-point-calculator', keyword: 'dew point calculator', category: 'climate-moisture',
    title: 'Dew Point Calculator from Temperature and Humidity', h1: 'Dew Point Calculator',
    description: 'Calculate dew point from air temperature and relative humidity, and see whether a surface such as a window, duct or wall will collect condensation.',
    inputs: [
      { id: 't', label: 'Air temperature', kind: 'number', unit: '°F', default: 70, step: 0.5 },
      { id: 'rh', label: 'Relative humidity', kind: 'number', unit: '%', default: 50, step: 1, min: 1 },
      { id: 's', label: 'Surface temperature to check (optional)', kind: 'number', unit: '°F', default: 48, step: 0.5, help: 'Window glass, cold-water pipe, supply duct' },
    ],
    compute: (v) => {
      const t0 = n(v, 't'), rh0 = n(v, 'rh');
      if (!(t0 >= -40 && t0 <= 122)) return { error: 'Enter an air temperature between −40 and 122 °F, the range where this formula is accurate.' };
      if (!(rh0 >= 1 && rh0 <= 100)) return { error: 'Relative humidity must be between 1 and 100%.' };
      const dp = G.dewPointF(t0, rh0);
      if (dp === null) return { error: 'Relative humidity must be between 1 and 100%.' };
      const s = n(v, 's');
      const rows = [{ label: 'Dew point (°C)', value: fmt(G.fToC(dp), 1) }];
      let note: string | undefined;
      if (Number.isFinite(s)) { rows.push({ label: 'Surface margin above dew point', value: `${fmt(s - dp, 1)} °F` }); note = s <= dp ? 'Condensation will form on this surface.' : s - dp < 3 ? 'Within 3 °F of dew point — condensation is likely at cold spots.' : 'No condensation expected on this surface.'; }
      return { primary: { label: 'Dew point', value: fmt(dp, 1), unit: '°F' }, rows, note };
    },
    formula: ['γ = ln(RH/100) + 17.625·T ÷ (243.04 + T)', 'Td = 243.04·γ ÷ (17.625 − γ)    (T and Td in °C)'],
    explanation: 'Dew point is the temperature at which air becomes saturated and water starts to condense. This calculator uses the Magnus formula with Alduchov–Eskridge coefficients, accurate to about 0.4 °C between −40 and 50 °C.',
    example: '70 °F air at 50% RH has a dew point of about 50.5 °F. A window glass surface at 48 °F is below it, so it will fog.',
    assumptions: ['Formula referenced to water, not ice; below freezing, frost point is slightly higher than dew point.', 'Relative humidity readings from consumer hygrometers are typically ±2–5%.'],
    references: ['Alduchov, O. A., and Eskridge, R. E. (1996), Journal of Applied Meteorology 35(4)', 'ASHRAE Handbook — Fundamentals, Chapter 1: Psychrometrics'],
    related: [{ href: '/tools/psychrometric-calculator', label: 'Psychrometric Calculator' }, { href: '/climate-moisture/humidity/ideal-indoor-humidity', label: 'Ideal Indoor Humidity' }, { href: '/climate-moisture/crawl-basement/basement-moisture', label: 'Basement Moisture' }],
    guide: [
      { type: 'h2', id: 'why', text: 'Why dew point matters in buildings' },
      { type: 'p', text: 'Relative humidity changes with temperature; dew point does not. That makes dew point the better number for predicting condensation on windows in winter, on ducts and cold-water pipes in summer, and inside wall and roof assemblies.' },
      { type: 'table', head: ['Situation', 'Surface', 'What to compare'], rows: [
        ['Winter window fogging', 'Inside glass surface', 'Glass temperature vs indoor dew point'],
        ['Sweating supply ducts in attics or crawl spaces', 'Duct jacket', 'Duct surface vs surrounding air dew point'],
        ['Basement walls in summer', 'Concrete wall', 'Wall temperature vs basement air dew point'],
        ['Cold-water pipes', 'Pipe surface', 'Water temperature vs room dew point'],
      ] },
      { type: 'h2', id: 'comfort', text: 'Dew point and comfort' },
      { type: 'p', text: 'Many people find indoor dew points between about 40 and 55 °F comfortable. Above about 60 °F air feels muggy. ASHRAE Standard 55 sets an upper humidity-ratio limit of 0.012 lb/lb (about 62 °F dew point) for its comfort zone.' },
      { type: 'h2', id: 'fix', text: 'Stopping condensation' },
      { type: 'ul', items: ['Raise the surface temperature: insulate ducts and pipes, use better glazing.', 'Lower the air’s dew point: dehumidify or ventilate with drier air.', 'Stop humid air reaching cold surfaces: air-seal and use vapor retarders where the climate calls for them.'] },
    ],
    faqs: [
      { q: 'What is a good indoor dew point?', a: 'Roughly 40–55 °F for comfort, staying below the temperature of your coldest surfaces to avoid condensation.' },
      { q: 'Is dew point the same as humidity?', a: 'No. Dew point measures the actual amount of moisture; relative humidity measures moisture relative to what the air could hold at its current temperature.' },
    ],
  },
  {
    slug: 'psychrometric-calculator', keyword: 'psychrometric calculator', category: 'climate-moisture',
    title: 'Psychrometric Calculator: Humidity Ratio, Enthalpy & Dew Point', h1: 'Psychrometric Calculator',
    description: 'Calculate humidity ratio (lb/lb and grains), enthalpy, specific volume and dew point from dry-bulb temperature, relative humidity and elevation.',
    inputs: [
      { id: 't', label: 'Dry-bulb temperature', kind: 'number', unit: '°F', default: 75, step: 0.5 },
      { id: 'rh', label: 'Relative humidity', kind: 'number', unit: '%', default: 50, step: 1, min: 1 },
      { id: 'z', label: 'Elevation', kind: 'number', unit: 'ft', default: 0, step: 100, min: 0 },
    ],
    compute: (v) => {
      if (!(n(v, 't') >= -40 && n(v, 't') <= 122)) return { error: 'Enter a dry-bulb temperature between −40 and 122 °F, the range where these equations are accurate.' };
      if (!(n(v, 'z') <= 15000)) return { error: 'Enter an elevation of 15,000 ft or less.' };
      const s = G.psychrometrics(n(v, 't'), n(v, 'rh'), n(v, 'z'));
      if (s === null) return { error: 'Relative humidity must be between 1 and 100% and elevation zero or above.' };
      return { primary: { label: 'Humidity ratio', value: fmt(s.grains, 1), unit: 'gr/lb' }, rows: [{ label: 'Humidity ratio (lb/lb)', value: fmt(s.humidityRatio, 5) }, { label: 'Enthalpy', value: `${fmt(s.enthalpy, 2)} Btu/lb dry air` }, { label: 'Specific volume', value: `${fmt(s.specificVolume, 2)} ft³/lb dry air` }, { label: 'Dew point', value: `${fmt(s.dewPoint, 1)} °F` }, { label: 'Barometric pressure', value: `${fmt(s.pressurePsia, 3)} psia` }] };
    },
    formula: ['W = 0.621945 × pw ÷ (p − pw)', 'h = 0.240·t + W·(1061 + 0.444·t)', 'v = 0.370486·(t + 459.67)·(1 + 1.607858·W) ÷ p'],
    explanation: 'These are the ASHRAE Fundamentals psychrometric equations in inch-pound units. Water-vapor partial pressure pw comes from relative humidity times the saturation pressure at the dry-bulb temperature; barometric pressure p falls with elevation.',
    example: '75 °F and 50% RH at sea level: W ≈ 0.0093 lb/lb (about 65 grains), h ≈ 28.1 Btu/lb, v ≈ 13.7 ft³/lb, dew point ≈ 55 °F.',
    assumptions: ['Saturation pressure from the Magnus approximation (within about 0.1% of ASHRAE tables at room conditions).', 'Standard atmosphere pressure at the entered elevation; weather systems change it by a few percent.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 1: Psychrometrics (equations 3, 22, 26, 32)'],
    related: [{ href: '/tools/dew-point-calculator', label: 'Dew Point Calculator' }, { href: '/tools/dehumidifier-size-calculator', label: 'Dehumidifier Size Calculator' }, { href: '/climate-moisture/humidity/psychrometric-chart', label: 'How to Read a Psychrometric Chart' }],
    guide: [
      { type: 'h2', id: 'properties', text: 'The properties and what they are used for' },
      { type: 'table', head: ['Property', 'Units', 'Used for'], rows: [
        ['Humidity ratio (W)', 'lb water per lb dry air, or grains (7,000 gr = 1 lb)', 'Moisture loads, dehumidifier sizing, ventilation latent load'],
        ['Enthalpy (h)', 'Btu per lb dry air', 'Total (sensible + latent) coil load: Q = 4.5 × CFM × Δh'],
        ['Specific volume (v)', 'ft³ per lb dry air', 'Converting CFM to mass flow at non-standard conditions'],
        ['Dew point', '°F', 'Condensation risk on surfaces'],
      ] },
      { type: 'formula', lines: ['Q_total = 4.5 × CFM × Δh', 'Q_latent ≈ 0.68 × CFM × ΔW(grains)'], where: '4.5 and 0.68 assume standard air density (0.075 lb/ft³).' },
      { type: 'h2', id: 'altitude', text: 'Why elevation matters' },
      { type: 'p', text: 'At 5,000 ft the barometric pressure is about 12.2 psia instead of 14.7. The same temperature and RH then hold more grains of moisture per pound of air, and each CFM carries less mass — so sensible and latent factors drop roughly 17%.' },
    ],
    faqs: [
      { q: 'How many grains of moisture are in a pound?', a: '7,000 grains equal one pound.' },
      { q: 'What is a typical indoor humidity ratio?', a: 'At 75 °F and 50% RH it is about 65 grains per pound at sea level.' },
    ],
  },
  {
    slug: 'air-purifier-room-size-calculator', keyword: 'air purifier room size calculator', category: 'indoor-air-quality',
    title: 'Air Purifier Room Size & CADR Calculator', h1: 'Air Purifier Room Size & CADR Calculator',
    description: 'Find the CADR an air purifier needs for your room, or the air changes per hour a purifier delivers, using the AHAM two-thirds rule and room volume.',
    inputs: [
      { id: 'area', label: 'Room floor area', kind: 'number', unit: 'ft²', default: 300, step: 10 },
      { id: 'h', label: 'Ceiling height', kind: 'number', unit: 'ft', default: 8, step: 0.5 },
      { id: 'cadr', label: 'Purifier smoke CADR', kind: 'number', unit: 'CFM', default: 200, step: 5, help: 'From the AHAM Verifide label' },
    ],
    compute: (v) => {
      const r = G.purifierAch(n(v, 'cadr'), n(v, 'area'), n(v, 'h'));
      if (r === null) return bad;
      return { primary: { label: 'Clean-air changes per hour', value: fmt(r.ach, 1), unit: 'ACH' }, rows: [{ label: 'Recommended minimum smoke CADR', value: `${fmt(r.recommendedCadr)} CFM` }, { label: 'This purifier vs recommendation', value: `${fmt((n(v, 'cadr') / r.recommendedCadr) * 100)}%` }], note: r.ach < 4 ? 'Below about 4–5 ACH; consider a larger unit or a second purifier.' : undefined };
    },
    formula: ['ACH = CADR × 60 ÷ (Area × Height)', 'Recommended CADR ≈ ⅔ × Area   (8 ft ceiling)'],
    explanation: 'CADR is the purifier’s clean-air delivery rate in cubic feet per minute, measured separately for smoke, dust and pollen. AHAM’s guidance — smoke CADR of at least two-thirds of the room’s floor area — corresponds to about five clean-air changes per hour in an 8 ft room.',
    example: 'A 300 ft² room with 8 ft ceilings needs a smoke CADR of about 200. A purifier with CADR 200 gives 200 × 60 ÷ 2,400 = 5 ACH.',
    assumptions: ['Assumes good mixing; corners and closed doors reduce effective cleaning.', 'Run at the speed whose CADR you entered; lower speeds deliver much less.', 'Scales the 2/3 rule by ceiling height above 8 ft.'],
    references: ['AHAM AC-1, Method for Measuring Performance of Portable Household Electric Room Air Cleaners', 'US EPA, Guide to Air Cleaners in the Home'],
    related: [{ href: '/indoor-air-quality/air-filters/hepa-filter', label: 'What Is a HEPA Filter?' }, { href: '/tools/air-changes-per-hour-calculator', label: 'ACH Calculator' }, { href: '/indoor-air-quality/air-filters/merv-ratings', label: 'MERV Ratings' }],
    guide: [
      { type: 'h2', id: 'cadr', text: 'Reading a CADR label' },
      { type: 'p', text: 'AHAM-verified purifiers list three CADR numbers. Smoke CADR covers the finest particles (0.09–1 µm) and is the most conservative; dust and pollen CADRs are for larger particles. Use smoke CADR for wildfire smoke and general sizing.' },
      { type: 'h2', id: 'targets', text: 'Clean-air ACH targets' },
      { type: 'table', head: ['Goal', 'Clean-air ACH'], rows: [['General allergy and dust relief', '4–5'], ['Wildfire smoke days', '5 or more'], ['Infection-risk reduction guidance (e.g., CDC for buildings)', '5 or more total equivalent ACH']] },
      { type: 'h2', id: 'tips', text: 'Getting rated performance' },
      { type: 'ul', items: ['Keep the purifier off walls and furniture by the distance its manual specifies.', 'Close windows and doors when purifying a room.', 'Replace filters on schedule — a loaded filter lowers airflow.', 'Check noise at the speed you need; a unit run on low because it is loud will not reach its rated CADR.'] },
    ],
    faqs: [
      { q: 'Can one purifier clean a whole house?', a: 'Only if its CADR is large enough for the total volume and air can move freely between rooms. Usually one unit per main room works better.' },
      { q: 'Is a higher CADR always better?', a: 'For cleaning, yes; but noise and energy rise with speed. A larger unit on a lower setting is often quieter than a small one on high.' },
    ],
  },
  {
    slug: 'fan-law-calculator', keyword: 'fan law calculator', category: 'hvac-equipment',
    title: 'Fan Law Calculator: CFM, Static Pressure & Power vs Speed', h1: 'Fan Law Calculator',
    description: 'Apply the fan affinity laws: see how airflow, static pressure and fan power change when a blower’s speed changes.',
    inputs: [
      { id: 'q', label: 'Current airflow', kind: 'number', unit: 'CFM', default: 1000, step: 10 },
      { id: 'p', label: 'Current static pressure', kind: 'number', unit: 'in. w.c.', default: 0.5, step: 0.01 },
      { id: 'w', label: 'Current fan power', kind: 'number', unit: 'W', default: 400, step: 5 },
      { id: 'r', label: 'New speed ÷ current speed', kind: 'number', unit: '×', default: 0.8, step: 0.05, help: 'Or target CFM ÷ current CFM' },
    ],
    compute: (v) => {
      const r = G.fanLaws(n(v, 'q'), n(v, 'p'), n(v, 'w'), n(v, 'r'));
      return r === null ? bad : { primary: { label: 'New airflow', value: fmt(r.q2), unit: 'CFM' }, rows: [{ label: 'New static pressure', value: `${fmt(r.p2, 3)} in. w.c.` }, { label: 'New fan power', value: `${fmt(r.w2)} W` }, { label: 'Power change', value: `${fmt((r.w2 / n(v, 'w') - 1) * 100)}%` }] };
    },
    formula: ['CFM₂ = CFM₁ × (N₂/N₁)', 'SP₂ = SP₁ × (N₂/N₁)²', 'W₂ = W₁ × (N₂/N₁)³'],
    explanation: 'For the same fan in the same duct system, airflow scales with speed, pressure with speed squared and power with speed cubed. Cutting airflow 20% cuts fan power almost in half.',
    example: '1,000 CFM at 0.50 in. w.c. and 400 W, slowed to 80%: 800 CFM, 0.32 in. w.c., 205 W.',
    assumptions: ['Same fan, same air density, same system curve (no dampers or filters changed).', 'Real ECM blowers hold programmed airflow and do not follow the laws when restrictions change.'],
    references: ['ASHRAE Handbook — HVAC Systems and Equipment, Chapter 21: Fans', 'AMCA Publication 201, Fans and Systems'],
    related: [{ href: '/airflow-ducts/static-pressure/external-static-pressure', label: 'External Static Pressure' }, { href: '/tools/static-pressure-calculator', label: 'Static Pressure Calculator' }, { href: '/airflow-ducts/duct-design/cfm-per-ton', label: 'CFM per Ton' }],
    guide: [
      { type: 'h2', id: 'use', text: 'Practical uses' },
      { type: 'ul', items: ['Estimate the static pressure after changing a blower tap to reach target CFM.', 'Show how much fan energy is saved by lowering airflow during dehumidification.', 'Check whether a duct system can carry more airflow: raising CFM 20% raises static pressure 44%.'] },
      { type: 'h2', id: 'system-curve', text: 'Fan curves and system curves' },
      { type: 'p', text: 'A duct system’s resistance rises with the square of airflow. The operating point is where that system curve crosses the fan curve. Changing speed moves along the system curve, which is why the squared and cubed relationships hold. Changing the system — a dirty filter, a closed damper — creates a new curve, and the laws no longer apply between the two states.' },
      { type: 'callout', tone: 'note', title: 'PSC vs ECM blowers', text: 'PSC blowers follow the fan laws closely. Constant-airflow ECM blowers raise speed to hold airflow as restrictions grow, so their power rises steeply with static pressure instead.' },
    ],
    faqs: [{ q: 'Do fan laws apply to ECM motors?', a: 'Between two speed settings on the same system, yes. When static pressure changes, a constant-airflow ECM adjusts speed to compensate, so use the manufacturer’s fan table.' }],
  },
  {
    slug: 'total-effective-length-calculator', keyword: 'total effective length calculator', category: 'airflow-ducts',
    title: 'Total Effective Length (TEL) & Friction Rate Calculator', h1: 'Total Effective Length (TEL) Calculator',
    description: 'Add straight duct lengths and fitting equivalent lengths for the longest supply and return runs, then compute the ACCA Manual D design friction rate.',
    inputs: [
      { id: 'ss', label: 'Longest supply run — straight duct', kind: 'number', unit: 'ft', default: 60, step: 1 },
      { id: 'sf', label: 'Supply fittings — equivalent length', kind: 'number', unit: 'ft', default: 120, step: 5 },
      { id: 'rs', label: 'Longest return run — straight duct', kind: 'number', unit: 'ft', default: 25, step: 1 },
      { id: 'rf', label: 'Return fittings — equivalent length', kind: 'number', unit: 'ft', default: 45, step: 5 },
      { id: 'asp', label: 'Available static pressure (ASP)', kind: 'number', unit: 'in. w.c.', default: 0.2, step: 0.01 },
    ],
    compute: (v) => {
      const tel = G.totalEffectiveLength(n(v, 'ss'), n(v, 'sf'), n(v, 'rs'), n(v, 'rf'));
      const asp = n(v, 'asp');
      if (tel === null || !(asp > 0)) return bad;
      const fr = (asp * 100) / tel;
      return { primary: { label: 'Total effective length', value: fmt(tel), unit: 'ft' }, rows: [{ label: 'Design friction rate', value: `${fmt(fr, 3)} in. w.c./100 ft` }, { label: 'Share from fittings', value: `${fmt(((n(v, 'sf') + n(v, 'rf')) / tel) * 100)}%` }], note: fr < 0.06 ? 'Friction rate is low; ducts will be large. Reducing fitting losses or raising ASP helps.' : fr > 0.18 ? 'Friction rate is high; check ASP and velocity limits.' : undefined };
    },
    formula: ['TEL = Σ straight lengths + Σ fitting equivalent lengths (longest supply + longest return)', 'Friction rate = ASP × 100 ÷ TEL'],
    explanation: 'Fittings — elbows, boots, takeoffs and plenum connections — usually add more equivalent length than the straight duct itself. Manual D uses the longest total path because the blower must overcome that path’s resistance.',
    example: 'Supply 60 ft + 120 ft fittings, return 25 ft + 45 ft fittings: TEL = 250 ft. With 0.20 in. ASP, friction rate = 0.08 in./100 ft.',
    assumptions: ['Equivalent lengths come from ACCA Manual D appendix tables for each fitting type.', 'The longest run is by effective length, not necessarily physical distance.'],
    references: ['ACCA Manual D, 3rd ed., Appendix 3 (fitting equivalent lengths)', 'Energy Vanguard, Duct Design 3 — Total Effective Length'],
    related: [{ href: '/tools/static-pressure-calculator', label: 'Static Pressure Calculator' }, { href: '/tools/duct-size-calculator', label: 'Duct Size Calculator' }, { href: '/resources/duct-size-chart', label: 'Duct Size Chart' }],
    guide: [
      { type: 'h2', id: 'fittings', text: 'Why fittings dominate' },
      { type: 'p', text: 'A single tight-radius elbow or a poorly shaped supply boot can equal 30–70 ft of straight duct in Manual D tables. Smooth, long-radius fittings and good takeoff designs shorten TEL, raise the friction rate and allow smaller ducts for the same airflow.' },
      { type: 'h2', id: 'process', text: 'Where TEL sits in Manual D' },
      { type: 'ol', items: ['Start with the blower’s rated pressure at design airflow.', 'Subtract coil, filter, grilles, registers and other component losses to get available static pressure.', 'Find the longest supply and return paths and their TEL.', 'Friction rate = ASP × 100 ÷ TEL; size every run at that rate, checking velocity limits.'] },
    ],
    faqs: [{ q: 'What friction rate is normal for houses?', a: 'Commonly 0.06–0.10 in. w.c. per 100 ft, but the right value comes from your own ASP and TEL, not a habit.' }],
  },
  {
    slug: 'return-grille-size-calculator', keyword: 'return grille size calculator', category: 'airflow-ducts',
    title: 'Return Grille Size Calculator (Free Area & Face Velocity)', h1: 'Return Grille Size Calculator',
    description: 'Size a return air grille from airflow, target face velocity and the grille’s free-area ratio, to keep returns quiet and pressure drop low.',
    inputs: [
      { id: 'cfm', label: 'Return airflow', kind: 'number', unit: 'CFM', default: 400, step: 10 },
      { id: 'fv', label: 'Target face velocity', kind: 'number', unit: 'ft/min', default: 400, step: 10, help: '≤ 400 typical; 300 or less for bedrooms and filter grilles' },
      { id: 'fa', label: 'Grille free-area ratio', kind: 'number', unit: '0–1', default: 0.7, step: 0.05, help: 'From the grille data sheet; stamped ≈ 0.5–0.7' },
    ],
    compute: (v) => {
      const g = G.grilleSize(n(v, 'cfm'), n(v, 'fv'), n(v, 'fa'));
      if (g === null) return { error: 'Free-area ratio must be between 0 and 1, and other values positive.' };
      // Common nominal return grille sizes, smallest area first.
      const sizes = [[10, 10], [12, 12], [14, 14], [20, 10], [20, 12], [16, 16], [20, 14], [24, 12], [20, 16], [24, 14], [20, 20], [24, 18], [20, 25], [24, 24], [20, 30], [30, 24], [30, 30]].filter(([a, b]) => a * b >= g.grossIn2);
      return { primary: { label: 'Minimum gross grille area', value: fmt(g.grossIn2), unit: 'in²' }, rows: [{ label: 'Free area needed', value: `${fmt(g.freeIn2)} in²` }, { label: 'Smallest common size', value: sizes.length ? `${sizes[0][0]} × ${sizes[0][1]} in` : 'Use two grilles' }] };
    },
    formula: ['Free area (in²) = CFM ÷ face velocity × 144', 'Gross area = Free area ÷ free-area ratio'],
    explanation: 'Grille noise and pressure drop depend on the velocity through its open (free) area. Grilles list free area or a free-area ratio; filter grilles need lower velocity because the filter adds resistance.',
    example: '400 CFM at 400 ft/min needs 144 in² of free area; with a 0.70 free-area ratio the grille must be at least 206 in² — a 20 × 12 in grille or larger.',
    assumptions: ['Common sizes listed are nominal; check the manufacturer’s free-area table.', 'Return duct sizing is separate; size it with the duct calculator at your friction rate.'],
    references: ['ACCA Manual T, Air Distribution Basics', 'Manufacturer grille performance data'],
    related: [{ href: '/tools/duct-size-calculator', label: 'Duct Size Calculator' }, { href: '/airflow-ducts/air-distribution/return-air-sizing', label: 'Return Air Sizing' }, { href: '/airflow-ducts/static-pressure/external-static-pressure', label: 'External Static Pressure' }],
    guide: [
      { type: 'h2', id: 'why', text: 'Undersized returns are the most common airflow problem' },
      { type: 'p', text: 'Field data from the National Comfort Institute show many residential systems operating well above rated static pressure, and restrictive returns are a leading cause. A return that whistles, a filter grille that pulls dust lines around its edge, or a closet door that slams when the blower starts are signs.' },
      { type: 'table', head: ['Location', 'Typical maximum face velocity'], rows: [['Central filter grille', '300 ft/min'], ['Bedroom or quiet room return', '300 ft/min'], ['Hallway or central return without filter', '400–500 ft/min'], ['Transfer grille', '300 ft/min']] },
    ],
    faqs: [{ q: 'How many CFM per return grille?', a: 'It depends on size and free area. A 20 × 20 in filter grille with about 0.7 free area at 300 ft/min carries roughly 580 CFM.' }],
  },
  {
    slug: 'superheat-subcooling-calculator', keyword: 'superheat subcooling calculator', category: 'hvac-troubleshooting',
    title: 'Superheat & Subcooling Calculator (Target Superheat)', h1: 'Superheat & Subcooling Target Calculator',
    description: 'Compute actual superheat and subcooling from line temperatures and saturation temperatures, and the target superheat for fixed-orifice systems.',
    inputs: [
      { id: 'wb', label: 'Indoor return wet-bulb', kind: 'number', unit: '°F', default: 63, step: 0.5 },
      { id: 'od', label: 'Outdoor dry-bulb', kind: 'number', unit: '°F', default: 85, step: 0.5 },
      { id: 'sl', label: 'Suction line temperature', kind: 'number', unit: '°F', default: 57, step: 0.5 },
      { id: 'es', label: 'Evaporator saturation temperature', kind: 'number', unit: '°F', default: 45, step: 0.5, help: 'From suction pressure via the P-T chart' },
      { id: 'cs', label: 'Condenser saturation temperature', kind: 'number', unit: '°F', default: 110, step: 0.5, help: 'From liquid pressure via the P-T chart' },
      { id: 'll', label: 'Liquid line temperature', kind: 'number', unit: '°F', default: 100, step: 0.5 },
    ],
    compute: (v) => {
      const t = G.targetSuperheat(n(v, 'wb'), n(v, 'od'));
      const sh = G.superheat(n(v, 'sl'), n(v, 'es'));
      const sc = G.subcooling(n(v, 'cs'), n(v, 'll'));
      if (t === null || sh === null || sc === null) return bad;
      return { primary: { label: 'Actual superheat', value: fmt(sh, 1), unit: '°F' }, rows: [{ label: 'Target superheat (fixed orifice)', value: t < 5 ? 'Below 5 °F — do not charge by superheat at these conditions' : `${fmt(t, 1)} °F` }, { label: 'Actual subcooling', value: `${fmt(sc, 1)} °F` }, { label: 'Superheat vs target', value: t < 5 ? '—' : `${fmt(sh - t, 1)} °F` }], note: 'TXV/EEV systems are charged by subcooling to the manufacturer’s target on the nameplate or charging chart.' };
    },
    formula: ['Superheat = suction line temp − evaporator saturation temp', 'Subcooling = condenser saturation temp − liquid line temp', 'Target SH (piston) = (3 × WB − 80 − ODB) ÷ 2'],
    explanation: 'Superheat shows how much the vapor has warmed after boiling off in the evaporator; subcooling shows how far the liquid has cooled below condensing temperature. Fixed-orifice systems are checked against a target superheat that depends on indoor wet-bulb and outdoor temperature; TXV systems against a target subcooling.',
    example: 'WB 63 °F, outdoor 85 °F: target superheat = (189 − 80 − 85) ÷ 2 = 12 °F. Suction line 57 °F with 45 °F saturation gives 12 °F actual — on target.',
    assumptions: ['Correct airflow must be confirmed first; low airflow lowers superheat and mimics overcharge.', 'Use the manufacturer’s charging chart where one is provided; it overrides the generic formula.'],
    references: ['Manufacturer service literature (fixed-orifice superheat charging charts)', 'ACCA Standard 5 (HVAC Quality Installation Specification)', 'US EPA Section 608 requirements'],
    related: [{ href: '/hvac-troubleshooting/ac-problems/ac-not-working', label: 'AC Not Working?' }, { href: '/hvac-equipment/coils-refrigerant/evaporator-coil', label: 'Evaporator Coils' }, { href: '/airflow-ducts/duct-design/cfm-per-ton', label: 'CFM per Ton' }],
    guide: [
      { type: 'callout', tone: 'safety', title: 'Licensed work only', text: 'Attaching gauges and adjusting refrigerant charge requires EPA Section 608 certification and proper PPE. This tool supports technicians; it is not a DIY charging guide.' },
      { type: 'h2', id: 'reading', text: 'Interpreting the readings' },
      { type: 'table', head: ['Superheat', 'Subcooling', 'Likely condition (after airflow is verified)'], rows: [
        ['High', 'Low', 'Undercharge or restriction before the metering device'],
        ['Low', 'High', 'Overcharge (piston) or TXV overfeeding'],
        ['High', 'High', 'Restriction at the metering device or liquid line'],
        ['Low', 'Low', 'Low indoor airflow or inefficient compressor'],
      ] },
      { type: 'h2', id: 'procedure', text: 'Measurement procedure' },
      { type: 'ol', items: ['Verify airflow and a clean filter and coils.', 'Run the system at least 15 minutes to stabilize.', 'Measure indoor return wet-bulb and outdoor dry-bulb at the condenser inlet.', 'Clamp insulated pipe probes 4–6 in from the service valves.', 'Read pressures and convert to saturation temperatures with the refrigerant’s P-T chart.'] },
    ],
    faqs: [{ q: 'Why is target superheat not shown sometimes?', a: 'At low wet-bulb or high outdoor temperatures the formula gives under 5 °F, where liquid could reach the compressor; manufacturers say not to charge by superheat then.' }],
  },
  {
    slug: 'attic-ventilation-calculator', keyword: 'attic ventilation calculator', category: 'ventilation',
    title: 'Attic Ventilation Calculator: Net Free Area (IRC 1/150 & 1/300)', h1: 'Attic Ventilation Calculator (Net Free Area)',
    description: 'Calculate the net free vent area an attic needs under the IRC 1/150 and 1/300 rules, split between intake and exhaust vents.',
    inputs: [
      { id: 'a', label: 'Attic floor area', kind: 'number', unit: 'ft²', default: 1500, step: 10 },
      { id: 'rule', label: 'Ratio', kind: 'select', default: '150', options: [{ value: '150', label: '1/150 (default)' }, { value: '300', label: '1/300 (with IRC conditions met)' }] },
      { id: 'nfa', label: 'NFA of one exhaust vent (optional)', kind: 'number', unit: 'in²', default: 50, step: 1, help: 'From the vent label' },
    ],
    compute: (v) => {
      const r = G.atticNfa(n(v, 'a'), v.rule === '300' ? 300 : 150);
      if (r === null) return bad;
      const per = n(v, 'nfa');
      return { primary: { label: 'Total net free area', value: fmt(r.totalIn2), unit: 'in²' }, rows: [{ label: 'Intake (lower) vents', value: `${fmt(r.intakeIn2)} in²` }, { label: 'Exhaust (upper) vents', value: `${fmt(r.exhaustIn2)} in²` }, { label: 'In ft²', value: fmt(r.totalIn2 / 144, 2) }, ...(per > 0 ? [{ label: 'Exhaust vents needed', value: String(Math.ceil(r.exhaustIn2 / per)) }] : [])] };
    },
    formula: ['NFA = attic floor area ÷ 150   (or ÷ 300)', 'Split about 50/50 intake and exhaust; never more exhaust than intake'],
    explanation: 'The International Residential Code (R806.2) requires net free ventilating area of 1/150 of the attic floor area, reduced to 1/300 when 40–50% of the area is in upper vents within 3 ft of the ridge and the rest in eave or soffit vents, as the code section sets out.',
    example: 'A 1,500 ft² attic at 1/150 needs 10 ft² (1,440 in²) of net free area: about 720 in² intake and 720 in² exhaust.',
    assumptions: ['Net free area, not gross vent size: screens and louvers reduce it — use the manufacturer’s NFA.', 'Unvented (conditioned) attics follow IRC R806.5 instead.'],
    references: ['International Residential Code R806.2 and R806.5', 'Manufacturer vent NFA ratings'],
    related: [{ href: '/ventilation/attic-whole-house/attic-ventilation', label: 'Attic Ventilation Guide' }, { href: '/tools/heat-loss-calculator', label: 'Heat Loss Calculator' }],
    guide: [
      { type: 'h2', id: 'balance', text: 'Balance intake and exhaust' },
      { type: 'p', text: 'Air should enter low at the soffits and leave high at the ridge. If exhaust exceeds intake, the attic can pull conditioned air from the house through ceiling leaks. Baffles keep insulation from blocking soffit vents.' },
      { type: 'callout', tone: 'note', title: 'Powered attic fans', text: 'Powered attic ventilators can depressurize the attic and pull conditioned air and even combustion gases from the house if the ceiling is leaky. Air-seal the ceiling first.' },
    ],
    faqs: [{ q: 'Can I mix ridge vents and gable vents?', a: 'Mixing exhaust types can short-circuit airflow, with one exhaust drawing from the other instead of from the soffits. Most manufacturers advise one exhaust type.' }],
  },
  {
    slug: 'r-value-calculator', keyword: 'r value calculator', category: 'heating-cooling',
    title: 'R-Value Calculator for Wall and Ceiling Assemblies', h1: 'R-Value Calculator (Assembly R and U-Factor)',
    description: 'Add the R-values of layers in a wall, ceiling or floor to get total R-value and U-factor, including air films, and see heat flow per square foot.',
    inputs: [
      { id: 'r1', label: 'Outside air film', kind: 'number', unit: 'R', default: 0.17, step: 0.01 },
      { id: 'r2', label: 'Siding / cladding', kind: 'number', unit: 'R', default: 0.62, step: 0.01 },
      { id: 'r3', label: 'Sheathing (e.g., 7/16 OSB ≈ 0.62)', kind: 'number', unit: 'R', default: 0.62, step: 0.01 },
      { id: 'r4', label: 'Insulation layer', kind: 'number', unit: 'R', default: 13, step: 0.5 },
      { id: 'r5', label: 'Continuous exterior insulation (if any)', kind: 'number', unit: 'R', default: 0, step: 0.5 },
      { id: 'r6', label: 'Gypsum board 1/2 in', kind: 'number', unit: 'R', default: 0.45, step: 0.01 },
      { id: 'r7', label: 'Inside air film', kind: 'number', unit: 'R', default: 0.68, step: 0.01 },
      { id: 'dt', label: 'Temperature difference', kind: 'number', unit: '°F', default: 60, step: 1 },
    ],
    compute: (v) => {
      const r = G.seriesR(['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7'].map((k) => n(v, k)));
      if (r === null) return bad;
      const dt = n(v, 'dt');
      return { primary: { label: 'Total R-value (insulated path)', value: fmt(r.r, 2) }, rows: [{ label: 'U-factor', value: `${fmt(r.u, 3)} Btu/h·ft²·°F` }, ...(dt > 0 ? [{ label: 'Heat flow per ft²', value: `${fmt(r.u * dt, 2)} Btu/h` }] : [])], note: 'This is the insulated-path R. Studs reduce whole-wall R by roughly 10–25% depending on framing; continuous exterior insulation is not bypassed.' };
    },
    formula: ['R_total = R₁ + R₂ + … + Rₙ', 'U = 1 ÷ R_total', 'q = U × ΔT   (Btu/h per ft²)'],
    explanation: 'Layers in series add their R-values. The U-factor is the inverse and gives heat flow per square foot per degree. Air films at each surface add a small but real resistance.',
    example: 'Air films 0.17 + 0.68, siding 0.62, OSB 0.62, R-13 batts and 1/2 in drywall 0.45 = R-15.5 through the insulated path; U = 0.064.',
    assumptions: ['One-dimensional heat flow through the insulated path; thermal bridging through framing is not included.', 'Material R-values from manufacturer data or ASHRAE tables.'],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 26: Heat, Air and Moisture Control in Building Assemblies — Material Properties', 'US DOE Energy Saver: insulation'],
    related: [{ href: '/tools/heat-loss-calculator', label: 'Heat Loss Calculator' }, { href: '/heating-cooling/hvac-basics/r-value-vs-u-value', label: 'R-Value and U-Value Explained' }],
    guide: [
      { type: 'h2', id: 'values', text: 'Typical layer R-values' },
      { type: 'table', head: ['Layer', 'Approximate R'], rows: [['Inside air film (wall)', '0.68'], ['Outside air film (15 mph wind)', '0.17'], ['1/2 in gypsum board', '0.45'], ['7/16 in OSB', '0.62'], ['Fiberglass batt, 3.5 in', '11–15'], ['Mineral wool, 3.5 in', '15'], ['XPS foam, per inch', '5'], ['Polyiso foam, per inch (rated)', '5.6–6'], ['Wood stud, per inch', '≈ 1.25']] },
      { type: 'h2', id: 'bridging', text: 'Thermal bridging' },
      { type: 'p', text: 'Wood studs have about one-third the R per inch of insulation and occupy roughly 15–25% of a wall. Steel studs bridge far more. Continuous exterior insulation covers the framing and raises whole-wall R much more efficiently than a thicker cavity alone.' },
    ],
    faqs: [{ q: 'Do R-values add for multiple layers?', a: 'Yes, for layers in series along the heat-flow path. Parallel paths (studs beside insulation) are combined by area-weighting their U-factors.' }],
  },
  {
    slug: 'cubic-feet-calculator', keyword: 'how to calculate cubic feet', category: 'airflow-ducts',
    title: 'Cubic Feet Calculator: How to Calculate Cubic Feet', h1: 'Cubic Feet Calculator (Boxes, Rooms and Cylinders)',
    description: 'Calculate cubic feet for a box, room or cylinder from feet, inches, yards or metres, with cubic yards, cubic inches, gallons, litres and the CFM for one air change.',
    inputs: [
      { id: 'shape', label: 'Shape', kind: 'select', default: 'box', options: [{ value: 'box', label: 'Box or room (L × W × H)' }, { value: 'cylinder', label: 'Cylinder (diameter × height)' }] },
      { id: 'unit', label: 'Measurement unit', kind: 'select', default: 'ft', options: [{ value: 'ft', label: 'Feet' }, { value: 'in', label: 'Inches' }, { value: 'yd', label: 'Yards' }, { value: 'm', label: 'Metres' }, { value: 'cm', label: 'Centimetres' }] },
      { id: 'L', label: 'Length', kind: 'number', default: 12, step: 0.1, help: 'Box or room' },
      { id: 'W', label: 'Width', kind: 'number', default: 10, step: 0.1, help: 'Box or room' },
      { id: 'H', label: 'Height (or depth)', kind: 'number', default: 8, step: 0.1, help: 'Both shapes' },
      { id: 'D', label: 'Diameter', kind: 'number', default: 2, step: 0.1, help: 'Cylinder' },
      { id: 'qty', label: 'Quantity', kind: 'number', default: 1, step: 1, min: 1 },
    ],
    compute: (v) => {
      const c = G.cubicFeet(String(v.shape), String(v.unit), n(v, 'L'), n(v, 'W'), n(v, 'H'), n(v, 'D'), n(v, 'qty'));
      if (c === null) return bad;
      return {
        primary: { label: 'Volume', value: fmt(c.ft3, c.ft3 < 10 ? 3 : 2), unit: 'ft³' },
        rows: [
          { label: 'Cubic yards', value: `${fmt(c.yd3, 3)} yd³` },
          { label: 'Cubic inches', value: `${fmt(c.in3, 0)} in³` },
          { label: 'Cubic metres', value: `${fmt(c.m3, 3)} m³` },
          { label: 'US gallons', value: `${fmt(c.gal, 1)} gal` },
          { label: 'Litres', value: `${fmt(c.liters, 1)} L` },
          { label: 'Airflow for 1 air change per hour', value: `${fmt(c.ft3 / 60, 1)} CFM` },
        ],
        note: 'Measurements are converted to feet first, then multiplied. For irregular spaces, split into boxes and add the volumes.',
      };
    },
    formula: ['Box: V = L × W × H', 'Cylinder: V = π × (D ÷ 2)² × H', '1 ft³ = 1,728 in³ = 1/27 yd³ = 7.48 US gal = 28.32 L'],
    explanation: 'Volume in cubic feet is length × width × height with every dimension in feet. Measure in any unit; the calculator converts each dimension to feet before multiplying, so inches are divided by 12 and metres multiplied by 3.2808.',
    example: 'A room 12 ft × 10 ft × 8 ft = 960 ft³ = 35.6 yd³. One air change per hour needs 960 ÷ 60 = 16 CFM.',
    assumptions: ['Shapes are treated as perfect boxes or cylinders; measure inside dimensions for capacity.', 'Gallons are US liquid gallons.'],
    references: ['NIST Handbook 44, Appendix C: General Tables of Units of Measurement', 'NIST Special Publication 811, Guide for the Use of the International System of Units'],
    related: [{ href: '/tools/air-changes-per-hour-calculator', label: 'Air Changes per Hour Calculator' }, { href: '/tools/cfm-calculator', label: 'CFM Calculator' }],
  },
  {
    slug: 'eer-calculator', keyword: 'eer calculator', category: 'heating-cooling',
    title: 'EER Calculator: Energy Efficiency Ratio, COP and kW per Ton', h1: 'EER Calculator (Energy Efficiency Ratio)',
    description: 'Calculate an air conditioner’s energy efficiency ratio (EER) from cooling capacity and power input, with COP, kW per ton, yearly kWh and running cost.',
    inputs: [
      { id: 'cap', label: 'Cooling capacity', kind: 'number', unit: 'Btu/h', default: 36000, step: 500 },
      { id: 'w', label: 'Power input', kind: 'number', unit: 'W', default: 3000, step: 10, help: 'From the AHRI certificate or measured volts × amps × power factor' },
      { id: 'hrs', label: 'Cooling hours per year', kind: 'number', unit: 'h', default: 1000, step: 50 },
      { id: 'rate', label: 'Electricity price', kind: 'number', unit: '$/kWh', default: 0.17, step: 0.01 },
    ],
    compute: (v) => {
      const e = G.eerFrom(n(v, 'cap'), n(v, 'w'));
      if (e === null) return bad;
      const hrs = n(v, 'hrs'), rate = n(v, 'rate');
      const kwh = (n(v, 'w') * hrs) / 1000;
      return {
        primary: { label: 'Energy efficiency ratio', value: fmt(e.eer, 2), unit: 'EER' },
        rows: [
          { label: 'Coefficient of performance', value: fmt(e.cop, 2) },
          { label: 'Power per ton of cooling', value: `${fmt(e.kwPerTon, 3)} kW/ton` },
          ...(hrs >= 0 && Number.isFinite(hrs) ? [{ label: 'Energy per year at full load', value: `${fmt(kwh, 0)} kWh` }] : []),
          ...(rate >= 0 && Number.isFinite(rate) && hrs >= 0 ? [{ label: 'Running cost per year', value: `$${fmt(kwh * rate, 0)}` }] : []),
        ],
        note: 'EER is a full-load rating at one condition (95 °F outdoors). Real seasonal use is better described by SEER2, so yearly kWh here is a full-load estimate.',
      };
    },
    formula: ['EER = cooling capacity (Btu/h) ÷ power input (W)', 'COP = EER ÷ 3.412', 'kW/ton = 12 ÷ EER', 'kWh per year = W × hours ÷ 1,000'],
    explanation: 'EER compares cooling output with electrical input at a single rating condition. Dividing by 3.412 converts it to the unitless COP, and 12 ÷ EER gives the kilowatts used per ton of cooling.',
    example: 'A 36,000 Btu/h unit drawing 3,000 W has EER 12.0, COP 3.52 and uses 1.0 kW per ton. Running 1,000 hours at full load uses 3,000 kWh, about $510 at $0.17/kWh.',
    assumptions: ['Capacity and power at the same operating condition.', 'Full-load hours are an estimate; actual use depends on climate and cycling.'],
    references: ['AHRI Standard 210/240, Performance Rating of Unitary Air-Conditioning and Air-Source Heat Pump Equipment', 'US DOE, 2023 Central Air Conditioner and Heat Pump Standards FAQ'],
    related: [{ href: '/tools/seer-savings-calculator', label: 'SEER Savings Calculator' }, { href: '/heating-cooling/hvac-basics/efficiency-ratings', label: 'Efficiency Ratings Explained' }],
  },
];

export type { Values, Result };
