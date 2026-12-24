/**
 * Calculator page extras required by the owner's page standards (Dec 24, 2026):
 * a variable legend, step-by-step hand calculation, 3–5 worked examples, rounding and limitation notes,
 * a genuine last-reviewed date and extra related links or sources.
 *
 * Worked examples hold INPUTS only. The page runs each through the calculator's own compute function at build
 * time, so the numbers shown always match what the calculator returns. Scenario text never states a result.
 */
import type { Values } from '@/lib/calc/catalog';

export type ToolExample = { title: string; scenario: string; values: Values };
export type ToolExtra = {
  /** Date the calculator, its formula and its examples were last checked against the sources. */
  reviewed: string;
  /** What every symbol in the formula means, with units. */
  where: string;
  /** How to do the calculation by hand, one step per item. */
  handSteps: string[];
  examples: ToolExample[];
  /** Rounding rules, exceptions and what the calculator does not cover. */
  limitations: string[];
  related?: { href: string; label: string }[];
  references?: string[];
};

const R = '2026-12-24';

export const TOOL_EXTRAS: Record<string, ToolExtra> = {
  'cfm-calculator': {
    reviewed: R,
    where: 'L, W and H are the room’s length, width and ceiling height in feet; ACH is the target air changes per hour; 60 converts hours to minutes. Qs is the room’s sensible heat gain (cooling) or loss (heating) in Btu/h; ΔT is the difference between room air and supply air in °F; 1.08 is standard-air density (0.075 lb/ft³) × specific heat (0.24 Btu/lb·°F) × 60 min/h.',
    handSteps: [
      'ACH method: multiply length × width × height to get the room volume in cubic feet.',
      'Multiply the volume by the air changes per hour you want.',
      'Divide by 60 to turn the hourly volume into cubic feet per minute.',
      'Load method: multiply 1.08 by the supply-air temperature difference.',
      'Divide the room’s sensible load in Btu/h by that product to get CFM.',
    ],
    examples: [
      { title: 'Bedroom at 6 ACH', scenario: 'A 14 × 12 ft bedroom with an 8 ft ceiling and a target of 6 air changes per hour.', values: { method: 'ach', L: 14, W: 12, H: 8, ach: 6 } },
      { title: 'Home office with a 9 ft ceiling', scenario: 'A 12 × 11 ft office, 9 ft ceiling, at a lighter 4 air changes per hour.', values: { method: 'ach', L: 12, W: 11, H: 9, ach: 4 } },
      { title: 'Small bathroom at 8 ACH', scenario: 'An 8 × 6 ft bathroom with an 8 ft ceiling, checked against 8 air changes per hour.', values: { method: 'ach', L: 8, W: 6, H: 8, ach: 8 } },
      { title: 'Cooling airflow from a room load', scenario: 'A room with a 2,600 Btu/h sensible gain and a 20 °F difference between room and supply air.', values: { method: 'load', q: 2600, dt: 20 } },
      { title: 'Same room, smaller temperature difference', scenario: 'The same 2,600 Btu/h room when the supply air is only 16 °F below room temperature, as with a warm attic duct.', values: { method: 'load', q: 2600, dt: 16 } },
    ],
    limitations: [
      'Airflow is rounded to the nearest whole CFM and room volume to the nearest cubic foot.',
      'The 1.08 factor is for sea-level standard air; at higher elevations air is thinner and the factor drops, so the same load needs more CFM.',
      'The calculator does not pick an ACH target or check a code minimum for you, and it does not replace a room-by-room ACCA Manual J load.',
    ],
  },
  'air-changes-per-hour-calculator': {
    reviewed: R,
    where: 'CFM is the airflow supplied to or exhausted from the room in cubic feet per minute; 60 converts minutes to hours; Volume is floor area × ceiling height in cubic feet. Minutes per air change is 60 ÷ ACH.',
    handSteps: [
      'Multiply the floor area by the ceiling height to get the room volume in cubic feet.',
      'Multiply the airflow in CFM by 60 to get cubic feet per hour.',
      'Divide the hourly airflow by the room volume. The result is air changes per hour.',
      'Divide 60 by the ACH if you want the minutes it takes to move one room volume of air.',
    ],
    examples: [
      { title: 'Bedroom with a 150 CFM supply', scenario: 'A 300 ft² room with 8 ft ceilings receiving 150 CFM.', values: { cfm: 150, area: 300, h: 8 } },
      { title: 'Bathroom exhaust fan', scenario: 'An 80 CFM fan in a 50 ft² bathroom with an 8 ft ceiling.', values: { cfm: 80, area: 50, h: 8 } },
      { title: 'Living room with a tall ceiling', scenario: 'A 600 ft² living room with a 10 ft ceiling and 200 CFM of supply air.', values: { cfm: 200, area: 600, h: 10 } },
      { title: 'Purifier or fan on a small room', scenario: 'A 144 ft² room with an 8 ft ceiling and 90 CFM of air moved through it.', values: { cfm: 90, area: 144, h: 8 } },
    ],
    limitations: [
      'ACH is shown to one decimal place and minutes per air change to one decimal place.',
      'The result assumes the air mixes evenly; dead corners and short-circuiting between supply and return lower the real dilution.',
      'This is mechanical airflow ACH, not ACH50 from a blower-door test, which measures leakage at 50 pascals and is not comparable.',
    ],
    related: [{ href: '/ventilation/fundamentals/whole-house-ventilation', label: 'Whole-House Ventilation' }, { href: '/ventilation/fundamentals/blower-door-test', label: 'Blower Door Test' }],
  },
  'ventilation-rate-calculator': {
    reviewed: R,
    where: 'Qtot is the total whole-dwelling ventilation rate in CFM; Afloor is the conditioned floor area in ft²; Nbr is the number of bedrooms, and Nbr + 1 is the occupant estimate ASHRAE 62.2 uses; 0.03 CFM per ft² and 7.5 CFM per person are the standard’s rates.',
    handSteps: [
      'Multiply the conditioned floor area by 0.03.',
      'Add 1 to the number of bedrooms and multiply by 7.5.',
      'Add the two terms. The sum is the total ventilation rate in CFM before any infiltration credit.',
    ],
    examples: [
      { title: 'Three-bedroom, 2,000 ft² house', scenario: 'A typical 2,000 ft² house with three bedrooms.', values: { area: 2000, br: 3 } },
      { title: 'Two-bedroom condo', scenario: 'A 1,200 ft² condo with two bedrooms.', values: { area: 1200, br: 2 } },
      { title: 'Larger four-bedroom home', scenario: 'A 3,200 ft² house with four bedrooms.', values: { area: 3200, br: 4 } },
      { title: 'Studio apartment', scenario: 'A 600 ft² studio with no separate bedroom.', values: { area: 600, br: 0 } },
    ],
    limitations: [
      'The total and both terms are rounded to the nearest whole CFM (terms to one decimal place).',
      'No infiltration credit is taken; ASHRAE 62.2 lets some detached houses reduce the fan rate based on a blower-door test.',
      'Bedrooms must be a whole number. Local codes may use an older edition or the IRC Section M1505 table, which gives different numbers.',
    ],
    related: [{ href: '/resources/ashrae-62.2-ventilation-table', label: 'ASHRAE 62.2 Ventilation Table' }, { href: '/ventilation/fundamentals/whole-house-ventilation', label: 'Whole-House Ventilation' }],
  },
  'duct-size-calculator': {
    reviewed: R,
    where: 'Q is airflow in CFM; D is the round duct’s inside diameter in inches; Δp/100 ft is the friction loss per 100 ft of straight duct in inches of water column; V is the average velocity in ft/min, using the duct area πD²/4 converted to square feet by dividing by 144.',
    handSteps: [
      'Pick the design friction rate from your available static pressure and total effective length (ASP × 100 ÷ TEL).',
      'Raise the airflow to the power 1.9 and multiply by 0.109136.',
      'Divide by the friction rate and raise the result to the power 1 ÷ 5.02. That is the exact diameter in inches.',
      'Round up to the next standard round size.',
      'Check the velocity in that size: CFM ÷ (π × D² ÷ 4 ÷ 144).',
    ],
    examples: [
      { title: 'Main branch at 0.08 friction', scenario: 'A 400 CFM run at the common 0.08 in. w.c. per 100 ft design friction rate.', values: { cfm: 400, fr: 0.08 } },
      { title: 'Bedroom branch', scenario: 'A 100 CFM bedroom branch at the same 0.08 friction rate.', values: { cfm: 100, fr: 0.08 } },
      { title: 'Trunk line', scenario: 'An 800 CFM supply trunk at 0.08 in. w.c. per 100 ft.', values: { cfm: 800, fr: 0.08 } },
      { title: 'Long run with little static to spare', scenario: 'The 400 CFM run again when the duct system only allows 0.05 in. w.c. per 100 ft.', values: { cfm: 400, fr: 0.05 } },
    ],
    limitations: [
      'The exact diameter is shown to 0.1 in; the next standard size comes from common round sizes from 4 to 36 in; velocity is rounded to the nearest ft/min and friction to 0.001 in. w.c.',
      'The friction equation is a fit of the ASHRAE chart for clean galvanized steel at standard air. Flex duct and duct board have more friction; use the manufacturer’s chart or a correction.',
      'Fittings are not included here. Add them through total effective length when you set the friction rate.',
    ],
  },
  'static-pressure-calculator': {
    reviewed: R,
    where: 'Psupply is the static pressure measured in the supply plenum after the coil and Preturn is the static pressure in the return before the filter, both in inches of water column; TESP adds their sizes and ignores the sign. Rated ESP is the maximum external static the equipment is rated for (nameplate or manual). ASP is the static pressure left for the ducts after coil, filter and grille losses; TEL is the total effective length of the longest supply plus return path in feet.',
    handSteps: [
      'Take the supply reading and the return reading and drop the minus sign from the return reading.',
      'Add them. That is total external static pressure (TESP).',
      'Divide TESP by the rated ESP and multiply by 100 to see how close the system runs to its limit.',
      'For design, multiply the available static pressure by 100 and divide by the total effective length to get the friction rate.',
    ],
    examples: [
      { title: 'Restricted system', scenario: 'Supply +0.48 and return −0.32 in. w.c. on equipment rated for 0.50 in.; 0.20 in. ASP over 250 ft TEL.', values: { sup: 0.48, ret: -0.32, rated: 0.5, asp: 0.2, tel: 250 } },
      { title: 'Healthy system', scenario: 'Supply +0.30 and return −0.18 in. w.c. on a 0.50 in. rating; 0.25 in. ASP over 300 ft TEL.', values: { sup: 0.3, ret: -0.18, rated: 0.5, asp: 0.25, tel: 300 } },
      { title: 'Undersized return', scenario: 'Supply +0.25 but return −0.55 in. w.c. on a 0.50 in. rating, a sign that the return side is choking the blower.', values: { sup: 0.25, ret: -0.55, rated: 0.5, asp: 0.18, tel: 280 } },
      { title: 'Higher-rated blower', scenario: 'Supply +0.40 and return −0.30 in. w.c. on a variable-speed air handler rated for 0.80 in.; 0.30 in. ASP over 220 ft TEL.', values: { sup: 0.4, ret: -0.3, rated: 0.8, asp: 0.3, tel: 220 } },
    ],
    limitations: [
      'TESP is shown to 0.01 in. w.c., percent of rating to the nearest whole percent and friction rate to 0.001 in. w.c. per 100 ft.',
      'Readings depend on where the test ports are. If the filter or coil is outside the ports you used, its pressure drop is not in the total.',
      'A rated ESP of zero or blank skips the comparison. The calculator does not read the blower table to give actual airflow.',
    ],
    related: [{ href: '/airflow-ducts/static-pressure/available-static-pressure', label: 'Available Static Pressure' }],
  },
  'btu-calculator': {
    reviewed: R,
    where: 'Base BTU/h is the ENERGY STAR chart capacity for the room’s floor area band. Shade multiplies it by 0.9 and strong sun by 1.1; each regular occupant beyond two adds 600 BTU/h; a kitchen adds 4,000 BTU/h. One ton is 12,000 BTU/h.',
    handSteps: [
      'Find the room’s floor area band in the ENERGY STAR chart and read its base capacity (for example, 351–400 ft² is 9,000 BTU/h).',
      'Multiply by 0.9 for a heavily shaded room or by 1.1 for a very sunny one.',
      'Add 600 BTU/h for each regular occupant above two.',
      'Add 4,000 BTU/h if the unit will cool a kitchen.',
      'Divide by 12,000 if you want the size in tons.',
    ],
    examples: [
      { title: 'Average 400 ft² room', scenario: 'A 400 ft² room with average sun and two people.', values: { area: 400, sun: 'normal', occ: 2, kit: false } },
      { title: 'Shaded small bedroom', scenario: 'A 150 ft² bedroom on the shaded side of the house with one person.', values: { area: 150, sun: 'shaded', occ: 1, kit: false } },
      { title: 'Sunny room with three people', scenario: 'The same 400 ft² room facing strong afternoon sun, used by three people.', values: { area: 400, sun: 'sunny', occ: 3, kit: false } },
      { title: 'Kitchen', scenario: 'A 300 ft² kitchen with average sun and two people.', values: { area: 300, sun: 'normal', occ: 2, kit: true } },
    ],
    limitations: [
      'Capacity is rounded to the nearest whole BTU/h and tons to two decimals. Buy the nearest size the market offers.',
      'The chart covers rooms up to 2,500 ft²; larger areas return a message instead of a number.',
      'It assumes typical 8 ft ceilings and average insulation, and it is for room units only, not central systems, which need ACCA Manual J.',
    ],
    related: [{ href: '/heating-cooling/air-conditioners/portable-air-conditioner', label: 'Portable Air Conditioners' }],
  },
  'dehumidifier-size-calculator': {
    reviewed: R,
    where: 'CFM is the outdoor air entering the space through leaks and ventilation; Wout and Win are the outdoor and target indoor humidity ratios in grains of water per pound of dry air; 4.5 converts CFM of standard air to pounds of air per hour (0.075 lb/ft³ × 60); 7,000 grains make a pound; one pint of water weighs about 1.04 lb.',
    handSteps: [
      'Subtract the target indoor humidity ratio from the outdoor humidity ratio, both in grains per pound.',
      'Multiply that difference by the outdoor-air CFM and by 4.5.',
      'Divide by 7,000. The result is pounds of water per hour.',
      'Multiply by 24 and divide by 1.04 to get pints per day.',
    ],
    examples: [
      { title: 'Humid summer, leaky basement', scenario: '50 CFM of outdoor air at 120 gr/lb, held at 64 gr/lb indoors.', values: { cfm: 50, wo: 120, wi: 64 } },
      { title: 'Tighter house, same weather', scenario: 'Only 25 CFM of outdoor air, same 120 gr/lb outside and 64 gr/lb target.', values: { cfm: 25, wo: 120, wi: 64 } },
      { title: 'Drier target', scenario: '50 CFM at 120 gr/lb outside, held at a drier 55 gr/lb (about 70 °F and 50% RH).', values: { cfm: 50, wo: 120, wi: 55 } },
      { title: 'Gulf Coast conditions', scenario: '40 CFM of outdoor air at 140 gr/lb, held at 64 gr/lb.', values: { cfm: 40, wo: 140, wi: 64 } },
    ],
    limitations: [
      'Pints per day are rounded to the nearest whole pint and pounds per hour to 0.01 lb.',
      'Only outdoor-air moisture is counted. Damp slabs and walls, people, cooking and showers add more, so treat the result as a minimum.',
      'Compare the result with capacities rated under the current DOE test (65 °F, 60% RH). Older ratings at 80 °F look larger for the same machine.',
    ],
    related: [{ href: '/climate-moisture/dehumidifiers/dehumidifier-buying-guide', label: 'Dehumidifier Buying Guide' }],
  },
  'flow-rate-calculator': {
    reviewed: R,
    where: 'Q is the volumetric flow rate; A is the inside cross-sectional area in ft²; V is the average velocity across that area in ft/min. 1 ft³/min = 7.4805 US gal/min = 1.699 m³/h.',
    handSteps: [
      'Find the inside area in square feet. For a round duct, area = π × D² ÷ 4 ÷ 144 with D in inches.',
      'Measure or estimate the average velocity in ft/min, ideally from a traverse of several points.',
      'Multiply area by velocity. The result is ft³/min (CFM).',
      'Multiply by 7.4805 for US gallons per minute or by 1.699 for cubic meters per hour.',
    ],
    examples: [
      { title: '12 in round duct', scenario: 'A 12 in duct has 0.785 ft² of area; air averages 600 ft/min.', values: { a: 0.785, v: 600 } },
      { title: '8 in branch', scenario: 'An 8 in duct (0.349 ft²) with an average velocity of 550 ft/min.', values: { a: 0.349, v: 550 } },
      { title: 'Rectangular trunk', scenario: 'A 20 × 8 in trunk (1.111 ft²) at 700 ft/min.', values: { a: 1.111, v: 700 } },
      { title: 'Filter face', scenario: 'A 20 × 25 in filter face (3.47 ft²) with 300 ft/min across it.', values: { a: 3.47, v: 300 } },
    ],
    limitations: [
      'Results are rounded to 0.1 in each unit.',
      'A single centerline reading overstates average velocity; use a traverse or the meter maker’s correction.',
      'The gallons-per-minute line is a unit conversion for liquids; it does not mean air and water behave the same way.',
    ],
    related: [{ href: '/airflow-ducts/duct-design/what-is-cfm', label: 'What Is CFM?' }],
  },
  'air-velocity-calculator': {
    reviewed: R,
    where: 'Q is airflow in CFM (air) or flow in US gallons per minute (water); D is the inside diameter in inches; A is the inside area. For air, A = πD²/4 ÷ 144 in ft² and V comes out in ft/min. For water, V = 0.4085 × gpm ÷ D² in ft/s. VP is velocity pressure in in. w.c. for standard air; 4005 is the standard-air constant.',
    handSteps: [
      'Air: work out the duct area in square feet, π × D² ÷ 4 ÷ 144.',
      'Divide the CFM by that area to get ft/min.',
      'For velocity pressure, divide the velocity by 4005 and square it.',
      'Water: multiply gpm by 0.4085 and divide by the inside diameter squared to get ft/s.',
    ],
    examples: [
      { title: 'Supply duct', scenario: '400 CFM in a 10 in round duct.', values: { mode: 'air', q: 400, d: 10 } },
      { title: 'Small branch', scenario: '120 CFM in a 6 in branch.', values: { mode: 'air', q: 120, d: 6 } },
      { title: 'Hydronic loop', scenario: '8 gpm of water in 3/4 in Type L copper (0.785 in inside diameter).', values: { mode: 'water', q: 8, d: 0.785 } },
      { title: 'Boiler supply pipe', scenario: '20 gpm in 1-1/4 in Type L copper (1.265 in inside diameter).', values: { mode: 'water', q: 20, d: 1.265 } },
    ],
    limitations: [
      'Air velocity is rounded to the nearest ft/min, velocity pressure to 0.001 in. w.c. and water velocity to 0.01 ft/s.',
      'Velocity pressure assumes standard air (0.075 lb/ft³). Use the actual inside diameter for pipe, not the nominal size.',
      'The 8 ft/s warning for water is a common guideline for copper hydronic piping, not a code limit.',
    ],
    related: [{ href: '/airflow-ducts/duct-design/velocity-pressure', label: 'Velocity Pressure' }],
  },
  'pipe-volume-calculator': {
    reviewed: R,
    where: 'D is the pipe’s inside diameter in inches (divided by 12 to get feet); L is the length in feet; V is the internal volume in cubic feet. 1 ft³ = 7.48052 US gallons = 28.3168 liters.',
    handSteps: [
      'Divide the inside diameter in inches by 12 to get feet.',
      'Square it, multiply by π and divide by 4. That is the inside area in square feet.',
      'Multiply by the length in feet to get cubic feet.',
      'Multiply by 7.48052 for US gallons or by 28.3168 for liters.',
    ],
    examples: [
      { title: '100 ft of 2 in pipe', scenario: 'A 100 ft run with a 2.0 in inside diameter.', values: { d: 2, l: 100 } },
      { title: 'Radiant floor loop', scenario: 'A 300 ft loop of 1/2 in PEX (about 0.475 in inside diameter).', values: { d: 0.475, l: 300 } },
      { title: 'Baseboard circuit', scenario: '120 ft of 3/4 in Type L copper (0.785 in inside diameter).', values: { d: 0.785, l: 120 } },
      { title: 'Chilled-water main', scenario: '250 ft of 4 in Schedule 40 steel (4.026 in inside diameter).', values: { d: 4.026, l: 250 } },
    ],
    limitations: [
      'Gallons are rounded to 0.01, cubic feet to 0.001 and liters to 0.1.',
      'Straight pipe only. Add the boiler, tank, fittings and emitters separately when you work out a glycol fill.',
      'Inside diameters in the examples are typical published values; check the table for your pipe type and schedule.',
    ],
    related: [{ href: '/resources/schedule-40-pipe', label: 'Schedule 40 Pipe Dimensions' }, { href: '/heating-cooling/boilers-radiant/hydronic-heating', label: 'Hydronic Heating' }],
  },
  'darcy-weisbach-calculator': {
    reviewed: R,
    where: 'hf is head loss (friction loss) in feet of water; f is the Darcy friction factor; L is pipe length; D is inside diameter; v is mean velocity; g is 32.174 ft/s²; Re is the Reynolds number; ν is the water’s kinematic viscosity at the chosen temperature; ε is the pipe wall roughness. The calculator works in SI units internally and converts back to feet, psi and ft/s.',
    handSteps: [
      'Convert flow to velocity: v = flow ÷ inside area.',
      'Find the Reynolds number: Re = v × D ÷ ν, using the viscosity at your water temperature.',
      'If Re is below about 2,300, f = 64 ÷ Re. Otherwise use the Swamee–Jain equation with ε/D and Re.',
      'Head loss = f × (L ÷ D) × v² ÷ (2g).',
      'Convert to pressure: psi = feet of head × water density ÷ 144 (about 0.433 psi per ft for cold water).',
    ],
    examples: [
      { title: 'Cold water in 1 in copper', scenario: '10 gpm through 100 ft of 1 in Type L copper (1.025 in ID) at 60 °F.', values: { gpm: 10, d: 1.025, l: 100, mat: 'copper', t: '60' } },
      { title: 'Hot water, same pipe', scenario: 'The same flow and pipe carrying 180 °F boiler water, which is less viscous.', values: { gpm: 10, d: 1.025, l: 100, mat: 'copper', t: '180' } },
      { title: 'PEX radiant loop', scenario: '0.6 gpm through 300 ft of 1/2 in PEX (0.475 in ID) at 140 °F.', values: { gpm: 0.6, d: 0.475, l: 300, mat: 'pex', t: '140' } },
      { title: 'Steel chilled-water main', scenario: '120 gpm through 200 ft of 3 in Schedule 40 steel (3.068 in ID) at 40 °F.', values: { gpm: 120, d: 3.068, l: 200, mat: 'steel', t: '40' } },
    ],
    limitations: [
      'Head loss and pressure drop are rounded to 0.01, the friction factor to 0.0001 and Reynolds number to the nearest whole number.',
      'Swamee–Jain matches the Colebrook equation within about 1% for Reynolds numbers from 5,000 to 100 million. Between about 2,300 and 4,000 flow is transitional and any friction factor is uncertain.',
      'Water only, at four set temperatures; glycol mixtures are more viscous and lose more head. Fittings and valves must be added as equivalent length.',
    ],
    related: [{ href: '/resources/moody-chart', label: 'Moody Chart' }, { href: '/resources/reynolds-number', label: 'Reynolds Number' }],
  },
  'hvac-unit-converter': {
    reviewed: R,
    where: 'BTU/h is British thermal units per hour; a ton of refrigeration is 12,000 BTU/h; kW is kilowatts (1 kW = 3,412.142 BTU/h); in. w.c. is inches of water column (1 in. w.c. = 249.0889 Pa at 60 °F); CFM is cubic feet per minute; gpm is US gallons per minute (3.785411784 L); cfs is cubic feet per second.',
    handSteps: [
      'Pick the conversion and find its factor in the formula list.',
      'Multiply by the factor when converting to the smaller unit, or divide when converting back. For example, BTU/h ÷ 12,000 = tons.',
      'Round only at the end so the conversion does not drift.',
    ],
    examples: [
      { title: 'Three-ton air conditioner', scenario: 'Convert 36,000 BTU/h to tons and kW.', values: { kind: 'btu', x: 36000 } },
      { title: 'Heat pump sized in tons', scenario: 'Convert a 2.5-ton heat pump to BTU/h and kW.', values: { kind: 'ton', x: 2.5 } },
      { title: 'Static pressure in pascals', scenario: 'Convert a 0.5 in. w.c. blower rating to pascals.', values: { kind: 'inwc', x: 0.5 } },
      { title: 'Ventilation in metric units', scenario: 'Convert 90 CFM to m³/h and liters per second.', values: { kind: 'cfm', x: 90 } },
      { title: 'Pump flow', scenario: 'Convert a 12 gpm circulator flow to liters per minute.', values: { kind: 'gpm', x: 12 } },
    ],
    limitations: [
      'Each result is rounded to the decimals shown (one to four places depending on the unit).',
      'Inches of water column are referenced to water at 60 °F; some tables use 39 °F or 68 °F, which changes the fourth digit.',
      'Gallons are US gallons. An imperial gallon is 4.546 liters.',
    ],
    related: [{ href: '/heating-cooling/sizing-costs/ac-tonnage', label: 'AC Tonnage Explained' }],
  },
  'seer-savings-calculator': {
    reviewed: R,
    where: 'BTU/h is the system’s cooling capacity; hours are equivalent full-load cooling hours per year for your climate; SEER2 is seasonal BTU of cooling per watt-hour of electricity under the DOE test in effect since 2023; 1,000 converts watt-hours to kWh; price is your all-in electricity rate per kWh.',
    handSteps: [
      'Multiply capacity by annual full-load hours to get BTU of cooling per year.',
      'Divide by (current SEER2 × 1,000) to get the current system’s kWh per year.',
      'Divide the same BTU by (new SEER2 × 1,000) for the new system.',
      'Subtract, then multiply the kWh saved by your price per kWh.',
    ],
    examples: [
      { title: 'Replacing an old 10 SEER2 unit', scenario: 'A 3-ton (36,000 BTU/h) system, 1,200 full-load hours, moving from SEER2 10 to 16 at $0.17 per kWh.', values: { cap: 36000, hrs: 1200, old: 10, new: 16, rate: 0.17 } },
      { title: 'Hot climate', scenario: 'The same equipment in a climate with 2,400 full-load hours.', values: { cap: 36000, hrs: 2400, old: 10, new: 16, rate: 0.17 } },
      { title: 'Small step up in efficiency', scenario: 'A 2-ton system, 1,200 hours, going from SEER2 13.4 to 15.2 at $0.15 per kWh.', values: { cap: 24000, hrs: 1200, old: 13.4, new: 15.2, rate: 0.15 } },
      { title: 'Mild climate', scenario: 'A 3-ton system with only 600 full-load hours, SEER2 10 to 16 at $0.17 per kWh.', values: { cap: 36000, hrs: 600, old: 10, new: 16, rate: 0.17 } },
    ],
    limitations: [
      'Dollar savings and kWh are rounded to the nearest whole number.',
      'Full-load hours are a simplification. Real use depends on climate, thermostat habits, duct losses and installation quality.',
      'Old SEER ratings are not the same as SEER2; convert before comparing. This is not financial advice; use your own utility rate and quotes.',
    ],
    related: [{ href: '/heating-cooling/air-conditioners/energy-efficient-air-conditioners', label: 'Energy-Efficient Air Conditioners' }, { href: '/tools/eer-calculator', label: 'EER Calculator' }],
  },
  'heat-loss-calculator': {
    reviewed: R,
    where: 'A is each surface’s area in ft²; R is its whole-assembly R-value (h·ft²·°F/Btu); U is a window or door U-factor (Btu/h·ft²·°F) from the NFRC label; ΔT is indoor design temperature minus the 99% outdoor design temperature in °F; ACH is natural air changes per hour; Volume is conditioned volume in ft³; 0.018 is the heat carried by a cubic foot of air per °F (0.075 lb/ft³ × 0.24 Btu/lb·°F).',
    handSteps: [
      'Subtract the outdoor design temperature from the indoor design temperature to get ΔT.',
      'For walls and ceiling, divide each area by its R-value and multiply by ΔT. Use net wall area (gross minus windows), as the calculator does.',
      'For windows and doors, multiply U-factor × area × ΔT.',
      'For air leakage, multiply 0.018 × ACH × volume × ΔT.',
      'Add every part. The sum is the design heat loss in Btu/h.',
    ],
    examples: [
      { title: 'Average house, cold climate', scenario: '1,200 ft² of R-13 walls, 200 ft² of U-0.30 windows, 1,000 ft² of R-38 ceiling and 8,000 ft³ at 0.5 ACH, 70 °F inside and 10 °F outside.', values: { walls: 1200, wallR: 13, windows: 200, windowU: 0.3, ceiling: 1000, ceilingR: 38, volume: 8000, ach: 0.5, in: 70, out: 10 } },
      { title: 'Same house after air sealing', scenario: 'Everything the same except air leakage cut to 0.3 ACH.', values: { walls: 1200, wallR: 13, windows: 200, windowU: 0.3, ceiling: 1000, ceilingR: 38, volume: 8000, ach: 0.3, in: 70, out: 10 } },
      { title: 'Older house with single glazing', scenario: 'R-11 walls, U-1.0 single-pane windows, R-19 ceiling and 0.8 ACH in the same climate.', values: { walls: 1200, wallR: 11, windows: 200, windowU: 1.0, ceiling: 1000, ceilingR: 19, volume: 8000, ach: 0.8, in: 70, out: 10 } },
      { title: 'Mild climate', scenario: 'The first house in a place with a 30 °F design temperature.', values: { walls: 1200, wallR: 13, windows: 200, windowU: 0.3, ceiling: 1000, ceilingR: 38, volume: 8000, ach: 0.5, in: 70, out: 30 } },
    ],
    limitations: [
      'Each part and the total are rounded to the nearest Btu/h; percentages to the nearest whole percent.',
      'Floors, basements, slab edges and duct losses are not included. Solar and internal gains are not credited, which is normal for heating design.',
      'Use whole-assembly R-values. Cavity insulation alone overstates R because studs bridge it. This is an estimate, not a full ACCA Manual J.',
    ],
  },
  'dew-point-calculator': {
    reviewed: R,
    where: 'T is air temperature and RH is relative humidity in percent; Td is the dew point. The Magnus formula works in °C with the Alduchov–Eskridge constants 17.625 and 243.04 °C; the calculator converts to and from °F. Surface margin is the surface temperature minus the dew point.',
    handSteps: [
      'Convert the air temperature to °C: (°F − 32) × 5 ÷ 9.',
      'Compute γ = ln(RH ÷ 100) + 17.625 × T ÷ (243.04 + T).',
      'Dew point in °C = 243.04 × γ ÷ (17.625 − γ). Convert back to °F with × 9 ÷ 5 + 32.',
      'Subtract the dew point from the surface temperature. Zero or less means condensation; under 3 °F means it is likely at cold spots.',
    ],
    examples: [
      { title: 'Winter window', scenario: '70 °F room air at 50% RH next to window glass at 48 °F.', values: { t: 70, rh: 50, s: 48 } },
      { title: 'Drier winter air', scenario: 'The same room at 30% RH with the same 48 °F glass.', values: { t: 70, rh: 30, s: 48 } },
      { title: 'Summer attic duct', scenario: 'Attic air at 95 °F and 45% RH around a supply duct whose jacket is 60 °F.', values: { t: 95, rh: 45, s: 60 } },
      { title: 'Basement wall', scenario: 'Basement air at 72 °F and 65% RH against a 58 °F concrete wall.', values: { t: 72, rh: 65, s: 58 } },
    ],
    limitations: [
      'Dew point and margin are shown to 0.1 °F.',
      'Accurate to about 0.4 °C between −40 and 50 °C (−40 to 122 °F); entries outside that range are refused.',
      'Below freezing the formula gives dew point over water; frost forms at a slightly higher frost point. Consumer hygrometers are often off by 2–5% RH.',
    ],
  },
  'psychrometric-calculator': {
    reviewed: R,
    where: 't is dry-bulb temperature in °F; pw is the water-vapor partial pressure (RH × saturation pressure at t); p is barometric pressure in psia, which falls with elevation; W is humidity ratio in lb of water per lb of dry air (× 7,000 for grains); h is enthalpy in Btu per lb of dry air; v is specific volume in ft³ per lb of dry air.',
    handSteps: [
      'Find the saturation vapor pressure at the dry-bulb temperature and multiply by RH ÷ 100 to get pw.',
      'Find barometric pressure for your elevation (14.696 psia at sea level).',
      'W = 0.621945 × pw ÷ (p − pw); multiply by 7,000 for grains per pound.',
      'Enthalpy h = 0.240 × t + W × (1,061 + 0.444 × t).',
      'Specific volume v = 0.370486 × (t + 459.67) × (1 + 1.607858 × W) ÷ p.',
    ],
    examples: [
      { title: 'Typical indoor summer air', scenario: '75 °F and 50% RH at sea level.', values: { t: 75, rh: 50, z: 0 } },
      { title: 'Humid outdoor design day', scenario: '90 °F and 55% RH at sea level.', values: { t: 90, rh: 55, z: 0 } },
      { title: 'Same indoor air in Denver', scenario: '75 °F and 50% RH at 5,280 ft.', values: { t: 75, rh: 50, z: 5280 } },
      { title: 'Cool spring air', scenario: '40 °F and 70% RH at sea level, the kind of outdoor air that feels damp but holds little moisture once heated.', values: { t: 40, rh: 70, z: 0 } },
    ],
    limitations: [
      'Grains are shown to 0.1, W to 0.00001 lb/lb, enthalpy and specific volume to 0.01 and dew point to 0.1 °F.',
      'Saturation pressure uses the Magnus approximation, within about 0.1% of ASHRAE tables at room conditions. Accepted range is −40 to 122 °F and up to 15,000 ft.',
      'Barometric pressure is the standard atmosphere for the elevation; weather changes it by a few percent.',
    ],
  },
  'air-purifier-room-size-calculator': {
    reviewed: R,
    where: 'CADR is the purifier’s smoke clean air delivery rate in CFM from its AHAM label; Area is floor area in ft²; Height is ceiling height in ft; ACH is clean-air changes per hour. The recommended CADR is two-thirds of the floor area for an 8 ft ceiling, scaled up for taller ceilings.',
    handSteps: [
      'Multiply floor area by ceiling height to get the room volume.',
      'Multiply the smoke CADR by 60 and divide by the volume. That is clean-air changes per hour.',
      'For the recommended size, take two-thirds of the floor area and multiply by ceiling height ÷ 8.',
    ],
    examples: [
      { title: 'Bedroom with a mid-size purifier', scenario: 'A 300 ft² room with 8 ft ceilings and a CADR 200 purifier.', values: { area: 300, h: 8, cadr: 200 } },
      { title: 'Living room, same purifier', scenario: 'The CADR 200 unit moved to a 450 ft² living room with 9 ft ceilings.', values: { area: 450, h: 9, cadr: 200 } },
      { title: 'Small office', scenario: 'A 120 ft² office, 8 ft ceiling, with a compact CADR 110 purifier.', values: { area: 120, h: 8, cadr: 110 } },
      { title: 'Large room, large purifier', scenario: 'A 500 ft² room with an 8 ft ceiling and a CADR 350 purifier.', values: { area: 500, h: 8, cadr: 350 } },
    ],
    limitations: [
      'Clean-air ACH is shown to 0.1, CADR to the nearest CFM and the comparison to the nearest whole percent.',
      'CADR is measured at the highest speed in a test chamber. Lower speeds, closed doors and poor placement deliver less.',
      'The two-thirds rule comes from AHAM consumer guidance for smoke; it is not a health standard.',
    ],
  },
  'fan-law-calculator': {
    reviewed: R,
    where: 'CFM₁, SP₁ and W₁ are the present airflow, static pressure (in. w.c.) and fan power (watts); N₂/N₁ is the ratio of new speed to present speed; CFM₂, SP₂ and W₂ are the new values for the same fan in the same duct system.',
    handSteps: [
      'Divide the new speed by the present speed (or the target CFM by the present CFM).',
      'Multiply present airflow by that ratio.',
      'Multiply present static pressure by the ratio squared.',
      'Multiply present fan power by the ratio cubed.',
    ],
    examples: [
      { title: 'Slowing a blower to 80%', scenario: '1,000 CFM at 0.50 in. w.c. and 400 W, speed cut to 80%.', values: { q: 1000, p: 0.5, w: 400, r: 0.8 } },
      { title: 'Dehumidification speed', scenario: 'A 1,200 CFM, 0.60 in. w.c., 500 W blower slowed to 75% for better moisture removal.', values: { q: 1200, p: 0.6, w: 500, r: 0.75 } },
      { title: 'Raising airflow 20%', scenario: 'An 800 CFM system at 0.45 in. w.c. and 300 W pushed to 120% speed.', values: { q: 800, p: 0.45, w: 300, r: 1.2 } },
      { title: 'Small exhaust fan', scenario: 'A 150 CFM fan at 0.25 in. w.c. and 25 W on its half-speed setting.', values: { q: 150, p: 0.25, w: 25, r: 0.5 } },
    ],
    limitations: [
      'Airflow and power are rounded to whole numbers and static pressure to 0.001 in. w.c.',
      'The laws hold only for the same fan, the same air density and the same system curve. A dirty filter or closed damper creates a new curve.',
      'Constant-airflow ECM blowers change speed by themselves when restrictions change; use the manufacturer’s fan table for them.',
    ],
  },
  'total-effective-length-calculator': {
    reviewed: R,
    where: 'Straight lengths are the measured duct runs in feet; fitting equivalent lengths are the ACCA Manual D values for each elbow, boot, takeoff and plenum fitting on the path, in feet; TEL is their total for the longest supply path plus the longest return path; ASP is the available static pressure for the ducts in in. w.c.',
    handSteps: [
      'Trace the supply path with the most effective length and add its straight sections.',
      'Look up each fitting on that path in the Manual D tables and add their equivalent lengths.',
      'Do the same for the longest return path, then add supply and return totals. That is TEL.',
      'Friction rate = ASP × 100 ÷ TEL.',
    ],
    examples: [
      { title: 'Typical ranch house', scenario: 'Supply 60 ft straight + 120 ft of fittings, return 25 ft + 45 ft of fittings, 0.20 in. ASP.', values: { ss: 60, sf: 120, rs: 25, rf: 45, asp: 0.2 } },
      { title: 'Better fittings', scenario: 'The same runs with long-radius elbows and better boots: supply fittings 70 ft, return fittings 30 ft.', values: { ss: 60, sf: 70, rs: 25, rf: 30, asp: 0.2 } },
      { title: 'Long attic runs', scenario: 'Supply 90 ft + 160 ft of fittings, return 40 ft + 60 ft, 0.18 in. ASP.', values: { ss: 90, sf: 160, rs: 40, rf: 60, asp: 0.18 } },
      { title: 'Compact system', scenario: 'Supply 35 ft + 80 ft, return 15 ft + 30 ft, 0.22 in. ASP.', values: { ss: 35, sf: 80, rs: 15, rf: 30, asp: 0.22 } },
    ],
    limitations: [
      'TEL and the fitting share are rounded to whole numbers; friction rate to 0.001 in. w.c. per 100 ft.',
      'The calculator does not look up fittings for you; equivalent lengths come from ACCA Manual D Appendix 3 or the fitting maker.',
      'The longest path is the one with the most effective length, which is not always the longest in feet.',
    ],
  },
  'return-grille-size-calculator': {
    reviewed: R,
    where: 'CFM is the airflow through the grille; face velocity is the target air speed through its free area in ft/min; 144 converts ft² to in²; free-area ratio is the open fraction of the grille face from the maker’s data (0 to 1); gross area is the nominal grille size needed.',
    handSteps: [
      'Divide the return CFM by the target face velocity to get free area in ft².',
      'Multiply by 144 to get square inches.',
      'Divide by the grille’s free-area ratio to get the gross (nominal) area.',
      'Pick a nominal size whose length × width is at least that area.',
    ],
    examples: [
      { title: 'Central return', scenario: '400 CFM at 400 ft/min through a grille with a 0.70 free-area ratio.', values: { cfm: 400, fv: 400, fa: 0.7 } },
      { title: 'Quiet bedroom return', scenario: '150 CFM at a quieter 300 ft/min with a 0.70 free-area ratio.', values: { cfm: 150, fv: 300, fa: 0.7 } },
      { title: 'Filter grille', scenario: '1,200 CFM through a filter grille at 300 ft/min with a 0.60 free-area ratio.', values: { cfm: 1200, fv: 300, fa: 0.6 } },
      { title: 'Stamped grille', scenario: '600 CFM at 400 ft/min through a stamped grille with a 0.50 free-area ratio.', values: { cfm: 600, fv: 400, fa: 0.5 } },
    ],
    limitations: [
      'Areas are rounded to the nearest square inch. Sizes come from a list of common nominal sizes; if none is big enough the result says to use two grilles.',
      'Check the maker’s free-area table for the exact grille. Filter grilles need lower velocity because the filter adds resistance.',
      'This sizes the grille face only. Size the return duct separately with the duct size calculator.',
    ],
  },
  'superheat-subcooling-calculator': {
    reviewed: R,
    where: 'Suction line temperature is measured on the vapor line near the outdoor unit; evaporator saturation temperature comes from suction pressure on the refrigerant’s P-T chart; condenser saturation temperature comes from liquid pressure; liquid line temperature is measured near the service valve; WB is indoor return-air wet-bulb and ODB is outdoor dry-bulb, both in °F.',
    handSteps: [
      'Read suction pressure and convert it to saturation temperature with the P-T chart for your refrigerant.',
      'Superheat = suction line temperature − evaporator saturation temperature.',
      'Read liquid pressure, convert it to condenser saturation temperature, and subtract the liquid line temperature. That is subcooling.',
      'For fixed-orifice systems, target superheat = (3 × indoor wet-bulb − 80 − outdoor dry-bulb) ÷ 2. Below 5 °F, do not charge by superheat.',
    ],
    examples: [
      { title: 'On target', scenario: 'Indoor wet-bulb 63 °F, outdoor 85 °F; suction line 57 °F at 45 °F saturation; condenser saturation 110 °F, liquid line 100 °F.', values: { wb: 63, od: 85, sl: 57, es: 45, cs: 110, ll: 100 } },
      { title: 'Superheat high', scenario: 'Same weather, but suction line 68 °F at 42 °F saturation and 4 °F of subcooling: signs of low charge or a restriction.', values: { wb: 63, od: 85, sl: 68, es: 42, cs: 106, ll: 102 } },
      { title: 'Hot day', scenario: 'Indoor wet-bulb 64 °F and outdoor 95 °F; suction line 53 °F at 46 °F saturation; condenser saturation 120 °F, liquid line 109 °F.', values: { wb: 64, od: 95, sl: 53, es: 46, cs: 120, ll: 109 } },
      { title: 'Conditions too hot for superheat charging', scenario: 'Indoor wet-bulb 60 °F and outdoor 100 °F, where the formula gives a target under 5 °F.', values: { wb: 60, od: 100, sl: 52, es: 47, cs: 122, ll: 112 } },
    ],
    limitations: [
      'All results are shown to 0.1 °F.',
      'The target formula is a generic fit of fixed-orifice charging charts; the manufacturer’s chart overrides it, and TXV or EEV systems are charged by subcooling to the nameplate target.',
      'Confirm airflow first. Refrigerant work requires EPA Section 608 certification in the United States.',
    ],
  },
  'attic-ventilation-calculator': {
    reviewed: R,
    where: 'Attic floor area is in ft²; 150 or 300 is the IRC ratio (1 ft² of net free area per 150 ft², or per 300 ft² when the code’s conditions are met); 144 converts ft² to in²; NFA is net free area, the open area after screens and louvers, from the vent label.',
    handSteps: [
      'Divide the attic floor area by 150 (or 300 if your attic qualifies).',
      'Multiply by 144 to get square inches of net free area.',
      'Split it about evenly between low intake vents and high exhaust vents, never with more exhaust than intake.',
      'Divide the exhaust share by one vent’s NFA and round up to get the number of exhaust vents.',
    ],
    examples: [
      { title: '1,500 ft² attic at 1/150', scenario: 'A 1,500 ft² attic with 50 in² NFA exhaust vents.', values: { a: 1500, rule: '150', nfa: 50 } },
      { title: 'Same attic at 1/300', scenario: 'The same attic where the 1/300 conditions of IRC R806.2 are met.', values: { a: 1500, rule: '300', nfa: 50 } },
      { title: 'Small garage attic', scenario: 'A 600 ft² attic at 1/150 with 18 in² NFA gable or roof vents.', values: { a: 600, rule: '150', nfa: 18 } },
      { title: 'Large house with ridge vent', scenario: 'A 2,400 ft² attic at 1/300 using ridge vent rated at 18 in² NFA per linear foot, so the vent count reads as feet of ridge vent.', values: { a: 2400, rule: '300', nfa: 18 } },
    ],
    limitations: [
      'Areas are rounded to the nearest square inch and ft² to 0.01. The vent count is rounded up.',
      'The 1/300 ratio applies only when the IRC conditions are met (for example, a vapor retarder in climate zones 6–8, or most exhaust area high in the attic). Local codes can differ.',
      'Unvented, conditioned attics follow IRC R806.5 and need no vents. Use the maker’s NFA, not the vent’s outside size.',
    ],
    related: [{ href: '/ventilation/attic-whole-house/roof-vents', label: 'Roof Vents' }],
  },
  'r-value-calculator': {
    reviewed: R,
    where: 'R₁ … Rₙ are the R-values of each layer in h·ft²·°F/Btu, including inside and outside air films; R_total is their sum along the insulated path; U = 1 ÷ R_total in Btu/h·ft²·°F; q is heat flow per square foot for a temperature difference ΔT in °F.',
    handSteps: [
      'List every layer from outside to inside, including the two air films.',
      'Add their R-values. That is the insulated-path R.',
      'Take 1 ÷ R_total to get the U-factor.',
      'Multiply U by the indoor–outdoor temperature difference to get Btu/h per square foot.',
    ],
    examples: [
      { title: '2×4 wall with R-13 batts', scenario: 'Air films, vinyl siding R-0.62, 7/16 in OSB R-0.62, R-13 batts and 1/2 in drywall, at a 60 °F difference.', values: { r1: 0.17, r2: 0.62, r3: 0.62, r4: 13, r5: 0, r6: 0.45, r7: 0.68, dt: 60 } },
      { title: 'Same wall with R-5 exterior foam', scenario: 'Adding 1 in of R-5 continuous foam outside the sheathing.', values: { r1: 0.17, r2: 0.62, r3: 0.62, r4: 13, r5: 5, r6: 0.45, r7: 0.68, dt: 60 } },
      { title: '2×6 wall with R-21 batts', scenario: 'The same layers with R-21 batts in a 2×6 wall.', values: { r1: 0.17, r2: 0.62, r3: 0.62, r4: 21, r5: 0, r6: 0.45, r7: 0.68, dt: 60 } },
      { title: 'Uninsulated wall', scenario: 'An old wall with an empty cavity (about R-1 for the air space) to show how much insulation matters.', values: { r1: 0.17, r2: 0.62, r3: 0.62, r4: 1, r5: 0, r6: 0.45, r7: 0.68, dt: 60 } },
    ],
    limitations: [
      'R is shown to 0.01, U to 0.001 and heat flow to 0.01 Btu/h per ft².',
      'This is the insulated path only. Studs and plates bridge the cavity insulation and lower whole-wall R by roughly 10–25%, depending on framing.',
      'Layer values in the examples are typical published figures; use manufacturer data or ASHRAE tables for your materials.',
    ],
    related: [{ href: '/resources/r-value-chart', label: 'R-Value Chart' }, { href: '/heating-cooling/hvac-basics/r-value-vs-u-value', label: 'R-Value vs U-Value' }],
  },
  'cubic-feet-calculator': {
    reviewed: R,
    where: 'L, W and H are length, width and height (or depth); D is a cylinder’s diameter; all are converted to feet first using the unit you pick (1 in = 1/12 ft, 1 yd = 3 ft, 1 m = 3.28084 ft); V is volume in ft³. 1 ft³ = 1,728 in³ = 1/27 yd³ = 7.48052 US gal = 28.3168 L.',
    handSteps: [
      'Convert every measurement to feet.',
      'Box: multiply length × width × height.',
      'Cylinder: halve the diameter, square it, multiply by π and by the height.',
      'Multiply by the quantity if you have several identical shapes.',
      'Convert: divide by 27 for cubic yards, multiply by 7.48 for gallons. Divide by 60 for the CFM that gives one air change per hour.',
    ],
    examples: [
      { title: 'Bedroom volume', scenario: 'A 12 × 10 ft room with an 8 ft ceiling.', values: { shape: 'box', unit: 'ft', L: 12, W: 10, H: 8, qty: 1 } },
      { title: 'Moving boxes in inches', scenario: 'Ten boxes measuring 18 × 18 × 16 in.', values: { shape: 'box', unit: 'in', L: 18, W: 18, H: 16, qty: 10 } },
      { title: 'Water heater tank', scenario: 'A cylinder 20 in across and 48 in tall.', values: { shape: 'cylinder', unit: 'in', D: 20, H: 48, qty: 1 } },
      { title: 'Metric room', scenario: 'A room 4 × 3.5 m with a 2.5 m ceiling.', values: { shape: 'box', unit: 'm', L: 4, W: 3.5, H: 2.5, qty: 1 } },
    ],
    limitations: [
      'Cubic feet are shown to two decimals (three below 10 ft³); other units to the decimals shown.',
      'Shapes are treated as perfect boxes and cylinders. Measure inside dimensions when you need capacity.',
      'Gallons are US liquid gallons.',
    ],
    related: [{ href: '/resources/tank-volume', label: 'Tank Volume' }],
  },
  'eer-calculator': {
    reviewed: R,
    where: 'Capacity is cooling output in Btu/h; power input is electrical input in watts at the same operating condition; EER is Btu/h per watt; COP is the same ratio without units (EER ÷ 3.412); kW per ton is electrical kW per 12,000 Btu/h of cooling; hours are full-load hours per year and price is dollars per kWh.',
    handSteps: [
      'Divide capacity in Btu/h by power input in watts. That is EER.',
      'Divide EER by 3.412 for COP, or divide 12 by EER for kW per ton.',
      'For yearly energy, multiply watts × hours and divide by 1,000 to get kWh.',
      'Multiply kWh by your electricity price for the yearly cost.',
    ],
    examples: [
      { title: 'Three-ton central AC', scenario: '36,000 Btu/h drawing 3,000 W, 1,000 full-load hours at $0.17 per kWh.', values: { cap: 36000, w: 3000, hrs: 1000, rate: 0.17 } },
      { title: 'Window unit', scenario: 'A 10,000 Btu/h window unit drawing 900 W, 800 hours at $0.17 per kWh.', values: { cap: 10000, w: 900, hrs: 800, rate: 0.17 } },
      { title: 'Older, less efficient unit', scenario: '36,000 Btu/h drawing 4,000 W, same 1,000 hours and price.', values: { cap: 36000, w: 4000, hrs: 1000, rate: 0.17 } },
      { title: 'Measured on a hot day', scenario: 'A unit measured at 30,000 Btu/h and 3,100 W at 95 °F outdoors, 1,200 hours at $0.14 per kWh.', values: { cap: 30000, w: 3100, hrs: 1200, rate: 0.14 } },
    ],
    limitations: [
      'EER and COP are shown to two decimals, kW per ton to two decimals and energy and cost to whole numbers.',
      'Capacity and power must be measured at the same condition. Rated EER2 uses the AHRI 210/240 test at 95 °F outdoors.',
      'Full-load hours are an estimate; cycling and part-load operation change real energy use.',
    ],
    related: [{ href: '/heating-cooling/hvac-basics/efficiency-ratings', label: 'SEER2, EER2 & HSPF2 Explained' }, { href: '/heating-cooling/air-conditioners/energy-efficient-air-conditioners', label: 'Energy-Efficient Air Conditioners' }, { href: '/heating-cooling/heat-pumps/coefficient-of-performance', label: 'Coefficient of Performance (COP)' }],
  },
};
