import { EXTRA_SECTIONS } from './mistakes';
import type { Article } from './types';
import { WAVE1A } from './wave1a';
import { WAVE1B } from './wave1b';
import { WAVE1C } from './wave1c';
import { WAVE2A } from './wave2a';
import { EXP1 } from './exp1';
import { EXP2 } from './exp2';
import { EXP3 } from './exp3';
import { EXP4 } from './exp4';
import { EXP5 } from './exp5';
import { EXP6 } from './exp6';
import { EXP7 } from './exp7';
import { EXP8 } from './exp8';
import { EXP9 } from './exp9';
import { NEW1 } from './new1';
import { NEW2 } from './new2';
import { NEW3 } from './new3';
import { NEW4 } from './new4';
import { NEW5 } from './new5';
import { NEW6 } from './new6';
import { NEW7 } from './new7';
import { NEW8 } from './new8';
import { NEW9 } from './new9';
import { NEW10 } from './new10';
import { NEW11 } from './new11';
import { NEW12 } from './new12';
import { NEW13 } from './new13';
import { NEW14 } from './new14';
import { NEW15 } from './new15';
import { NEW16 } from './new16';
import { NEW17 } from './new17';
import { NEW18 } from './new18';
import { NEW19 } from './new19';
import { NEW20 } from './new20';
import { NEW21 } from './new21';
import { NEW22 } from './new22';
import { NEW23 } from './new23';
import { NEW24 } from './new24';
import { NEW25 } from './new25';
import { NEW26 } from './new26';
import { NEW27 } from './new27';
import { NEW28 } from './new28';
import { NEW29 } from './new29';
import { NEW30 } from './new30';
import { NEW31 } from './new31';
import { NEW32 } from './new32';
import { NEW33 } from './new33';
import { NEW34 } from './new34';
import { NEW35 } from './new35';
import { NEW36 } from './new36';
import { NEW37 } from './new37';
import { NEW38 } from './new38';
import { NEW39 } from './new39';
import { NEW40 } from './new40';
import { NEW41 } from './new41';
import { NEW42 } from './new42';
import { NEW43 } from './new43';
import { NEW44 } from './new44';
import { NEW45 } from './new45';
import { NEW46 } from './new46';
import { NEW47 } from './new47';
import { NEW48 } from './new48';
import { NEW49 } from './new49';
import { NEW50 } from './new50';
import { NEW51 } from './new51';
import { NEW52 } from './new52';
import { NEW53 } from './new53';
import { NEW54 } from './new54';
import { NEW55 } from './new55';
import { NEW56 } from './new56';
import { NEW57 } from './new57';
import { NEW58 } from './new58';
import { NEW59 } from './new59';
import { NEW60 } from './new60';
import { NEW61 } from './new61';
import { NEW62 } from './new62';
import { NEW63 } from './new63';
import { NEW64 } from './new64';
import { NEW65 } from './new65';
import { NEW66 } from './new66';
import { NEW67 } from './new67';
import { NEW68 } from './new68';
import { NEW69 } from './new69';
import { NEW70 } from './new70';
import { NEW71 } from './new71';
import { NEW72 } from './new72';
import { NEW73 } from './new73';
import { NEW74 } from './new74';
import { NEW75 } from './new75';
import { NEW76 } from './new76';
import { KEY_POINTS } from './keypoints';

const D = '2026-12-20';

const CORE: Record<string, Article> = {
  '/airflow-ducts/static-pressure/external-static-pressure': {
    seoTitle: 'External Static Pressure: What It Is & How to Measure',
    title: 'External Static Pressure: What It Is and How to Measure It',
    description: 'What total external static pressure (TESP) means, where to drill test ports, how to read a manometer, and what high static says about your ducts and filter.',
    badge: 'Engineering Guide', published: D, modified: D, readMin: 11, comments: true,
    intro: 'Total external static pressure (TESP) is the resistance your blower works against outside its own cabinet. Measuring it is the quickest way to tell whether ductwork, filters and coils are choking airflow.',
    blocks: [
      { type: 'h2', id: 'what', text: 'What external static pressure means' },
      { type: 'p', text: 'Static pressure is the pressure air exerts outward on duct walls, measured in inches of water column (in. w.c.). The blower creates a pressure rise; every component outside the cabinet consumes part of it. TESP is the sum of the supply-side positive pressure and the return-side negative pressure, taken as magnitudes.' },
      { type: 'p', text: 'Manufacturers rate furnaces and air handlers at a maximum external static pressure — commonly 0.5 in. w.c. for residential equipment, sometimes 0.8 or 1.0 in. for ECM blowers. The blower table in the installation manual shows the airflow delivered at each pressure and speed setting.' },
      { type: 'figure', diagram: 'tesp-ports', caption: 'Test ports for TESP when the filter and coil are part of the rated cabinet. If the filter is in an external rack or return grille, drill port 1 upstream of it.' },
      { type: 'h2', id: 'measure', text: 'How to measure TESP' },
      { type: 'ol', items: [
        'Run the system in the mode and fan speed you want to verify (cooling speed is usually highest), with a clean filter installed.',
        'Drill a 3/8 in. port in the return between the filter and the cabinet, and one in the supply plenum downstream of the coil.',
        'Insert static pressure tips facing into the airflow and connect them to a digital manometer.',
        'Add the two readings as magnitudes: −0.32 and +0.48 in. w.c. give a TESP of 0.80 in. w.c.',
        'Seal both ports with plugs rated for duct use and record the readings on the equipment.',
      ] },
      { type: 'callout', tone: 'safety', title: 'Safety', text: 'Keep tubing and hands clear of the blower and disconnect power before drilling near wiring. Never drill into a refrigerant coil, a coil drain pan, or the heat exchanger of a gas furnace.' },
      { type: 'ad' },
      { type: 'h2', id: 'read', text: 'Reading the result' },
      { type: 'p', text: 'Compare your TESP with the maximum on the rating plate, then find the measured pressure in the blower table to see what airflow you are actually getting. A system delivering 320 CFM per ton instead of 400 will freeze coils more easily, lose capacity and, on furnaces, can overheat the heat exchanger.' },
      { type: 'table', head: ['Measured vs rated', 'What it usually means'], rows: [
        ['At or below rated', 'Ducts are within the blower’s design range'],
        ['Up to about 20% above', 'Reduced airflow; check the filter and coil drops first'],
        ['Well above rated', 'Undersized or restricted ducts; airflow, efficiency and blower life suffer'],
      ] },
      { type: 'h2', id: 'components', text: 'Splitting the pressure by component' },
      { type: 'p', text: 'Adding ports across the filter and the coil shows where the pressure goes. A typical budget for a 0.5 in. system leaves only about 0.2 in. for supply and return ductwork once the coil, filter, grilles and registers have taken their share — the available static pressure (ASP) used in ACCA Manual D.' },
      { type: 'formula', lines: ['ASP = Rated ESP − (coil + filter + grilles + registers + dampers)', 'Friction rate = (ASP × 100) ÷ TEL'], where: 'TEL = total effective length of the longest supply plus return run, including fitting equivalent lengths.' },
      { type: 'h2', id: 'fix', text: 'Common causes of high static' },
      { type: 'ul', items: [
        'Undersized or too few return grilles and ducts — the most common cause in houses.',
        'High-MERV 1 in. filters in a slot designed for fiberglass media; a 4–5 in. media cabinet lowers the drop.',
        'Dirty or oversized-for-airflow evaporator coils.',
        'Crushed, kinked or over-long flex duct, and closed or failed dampers.',
      ] },
      { type: 'callout', tone: 'pro', title: 'When to call a professional', text: 'If TESP is far above the rating, a technician can measure actual airflow with a flow hood or traverse and redesign the restrictive section using Manual D.' },
    ],
    faqs: [
      { q: 'Is static pressure the same as airflow?', a: 'No. Static pressure is resistance. Airflow (CFM) is read from the blower table at the measured pressure, or measured directly with a flow hood or duct traverse.' },
      { q: 'What manometer do I need?', a: 'A digital manometer with 0.01 in. w.c. resolution and static pressure tips is enough for residential work.' },
      { q: 'Does a higher MERV filter always raise static pressure?', a: 'Usually, but filter depth matters as much as rating. A 4 in. MERV 13 filter can have a lower pressure drop than a 1 in. MERV 8 of the same face size.' },
    ],
    references: ['ACCA Manual D — Residential Duct Systems, 3rd ed.', 'ASHRAE Handbook — Fundamentals, Chapter 21: Duct Design', 'Equipment installation manuals: blower performance tables'],
    related: [{ href: '/tools/static-pressure-calculator', label: 'Static Pressure Calculator' }, { href: '/tools/duct-size-calculator', label: 'Duct Size Calculator' }, { href: '/indoor-air-quality/air-filters/merv-ratings', label: 'MERV Ratings Explained' }, { href: '/airflow-ducts/duct-design/cfm-per-ton', label: 'How Many CFM per Ton?' }],
  },

  '/airflow-ducts/duct-design/what-is-cfm': {
    seoTitle: 'What Is CFM? Cubic Feet per Minute in HVAC Explained',
    title: 'What Is CFM? Cubic Feet per Minute in HVAC',
    description: 'CFM (cubic feet per minute) measures airflow volume. Learn how it is calculated, typical CFM values for rooms, fans and AC systems, and how to measure it.',
    badge: 'Educational Guide', published: D, modified: D, readMin: 7, comments: true,
    intro: 'CFM — cubic feet per minute — is the volume of air moving past a point each minute. It is the basic unit for sizing fans, ducts, registers and ventilation in US HVAC work.',
    blocks: [
      { type: 'h2', id: 'definition', text: 'CFM defined' },
      { type: 'p', text: 'One CFM is one cubic foot of air per minute. Multiply the cross-sectional area of a duct (ft²) by the average air velocity (ft/min) and you get CFM. In metric units the same quantity is expressed in m³/h or L/s; 1 CFM equals 1.699 m³/h.' },
      { type: 'formula', lines: ['CFM = Area (ft²) × Velocity (ft/min)'] },
      { type: 'h2', id: 'typical', text: 'Typical CFM values' },
      { type: 'table', head: ['Application', 'Typical airflow', 'Basis'], rows: [
        ['Central AC or heat pump', '350–450 CFM per ton (400 nominal)', 'Manufacturer data; lower in humid climates'],
        ['Bathroom exhaust', '50 CFM intermittent or 20 CFM continuous', 'ASHRAE 62.2 local exhaust'],
        ['Kitchen range hood', '100 CFM intermittent minimum', 'ASHRAE 62.2 local exhaust'],
        ['Whole-dwelling ventilation', '0.03 × ft² + 7.5 × (bedrooms + 1)', 'ASHRAE 62.2-2016'],
      ] },
      { type: 'h2', id: 'calculate', text: 'Calculating CFM for a room' },
      { type: 'p', text: 'Two methods are common. For ventilation or air cleaning, start from a target number of air changes per hour (ACH): CFM = room volume × ACH ÷ 60. For heating and cooling, airflow comes from the room’s sensible load: CFM = load ÷ (1.08 × supply-air temperature difference).' },
      { type: 'formula', lines: ['CFM = (L × W × H × ACH) ÷ 60', 'CFM = Qs ÷ (1.08 × ΔT)'] },
      { type: 'ad' },
      { type: 'h2', id: 'measure', text: 'Measuring CFM' },
      { type: 'ul', items: [
        'Flow hood (capture hood) over a register — fast and direct for supply and return grilles.',
        'Duct traverse with a pitot tube or hot-wire anemometer, averaging readings across the duct.',
        'Blower table lookup from measured external static pressure.',
        'Temperature-rise method on furnaces: CFM = output Btu/h ÷ (1.08 × rise).',
      ] },
      { type: 'h2', id: 'scfm', text: 'CFM, SCFM and altitude' },
      { type: 'p', text: 'The 1.08 factor assumes standard air (0.075 lb/ft³). At higher elevations air is less dense, so the same volumetric CFM carries less heat. Equipment selection at altitude should use corrected values from the manufacturer.' },
    ],
    faqs: [
      { q: 'How many CFM do I need per square foot?', a: 'There is no fixed number. Cooling airflow follows the room load; a rough residential range is 0.8–1.2 CFM per ft², but use a Manual J load for design.' },
      { q: 'Is higher CFM always better?', a: 'No. Too much airflow on an AC raises the coil temperature and reduces dehumidification; too much velocity at registers causes noise and drafts.' },
    ],
    references: ['ANSI/ASHRAE Standard 62.2-2016', 'ASHRAE Handbook — Fundamentals, Chapters 1 and 36'],
    related: [{ href: '/tools/cfm-calculator', label: 'CFM Calculator' }, { href: '/airflow-ducts/duct-design/cfm-per-ton', label: 'CFM per Ton' }, { href: '/tools/air-changes-per-hour-calculator', label: 'ACH Calculator' }, { href: '/resources/duct-size-chart', label: 'Duct Size Chart' }],
  },

  '/airflow-ducts/duct-design/cfm-per-ton': {
    seoTitle: 'How Many CFM per Ton? Airflow per Ton Explained',
    title: 'How Many CFM per Ton? Airflow per Ton Explained',
    description: 'Why 400 CFM per ton is the nominal AC airflow, when to run 350 or 450 CFM per ton, and how airflow affects capacity, humidity removal and coil freezing.',
    badge: 'Engineering Guide', published: D, modified: D, readMin: 8, comments: true,
    intro: 'Most air conditioners and heat pumps are rated around 400 CFM of indoor airflow per ton of cooling. The right setting for a particular house depends on climate, latent load and the duct system.',
    blocks: [
      { type: 'h2', id: 'nominal', text: 'Where 400 CFM per ton comes from' },
      { type: 'p', text: 'One ton is 12,000 Btu/h. At about 400 CFM per ton, a typical residential coil produces a supply-air temperature roughly 18–22 °F below return air and a sensible heat ratio near 0.75 — a reasonable balance of temperature drop and moisture removal.' },
      { type: 'table', head: ['Setting', 'Typical use', 'Effect'], rows: [
        ['≈ 350 CFM/ton', 'Hot-humid climates, high latent load', 'Colder coil, more moisture removal, slightly less total capacity'],
        ['≈ 400 CFM/ton', 'Mixed climates (nominal)', 'Rated capacity and efficiency'],
        ['≈ 450 CFM/ton', 'Hot-dry climates', 'More sensible capacity, little dehumidification'],
      ] },
      { type: 'h2', id: 'check', text: 'Checking actual airflow' },
      { type: 'p', text: 'Multiply nominal tonnage by the target CFM per ton, then compare it with measured airflow — from a flow hood, a traverse, or the blower table at measured external static pressure. Low airflow is common in existing homes because of restrictive returns and filters.' },
      { type: 'formula', lines: ['Target CFM = tons × CFM per ton', 'Example: 3 tons × 400 = 1,200 CFM'] },
      { type: 'callout', tone: 'note', title: 'Low airflow warning signs', text: 'Frost on the suction line or coil, long run times, high supply-air temperature drop (above ~22 °F) and whistling returns all point to airflow below about 350 CFM per ton.' },
      { type: 'ad' },
      { type: 'h2', id: 'heat-pumps', text: 'Heat pumps and variable-speed equipment' },
      { type: 'p', text: 'Inverter and variable-speed systems change airflow with compressor speed, so “CFM per ton” applies to the current capacity, not just the nameplate. Their controls often offer humidity or climate settings that lower airflow during dehumidification.' },
    ],
    faqs: [
      { q: 'How many CFM is a 3-ton AC?', a: 'About 1,200 CFM at the nominal 400 CFM per ton, with a practical range of roughly 1,050–1,350 CFM depending on climate and setup.' },
      { q: 'Can I just raise the fan speed?', a: 'Only if the ducts can carry it. Higher speed against high static may add noise and blower power without adding much airflow; measure static pressure first.' },
    ],
    references: ['ACCA Manual S — Residential Equipment Selection', 'Manufacturer expanded performance data'],
    related: [{ href: '/airflow-ducts/static-pressure/external-static-pressure', label: 'External Static Pressure' }, { href: '/tools/cfm-calculator', label: 'CFM Calculator' }, { href: '/tools/hvac-unit-converter', label: 'BTU to Tons Converter' }],
  },

  '/ventilation/erv-hrv/erv-vs-hrv': {
    seoTitle: 'ERV vs HRV: Which Ventilator Fits Your Climate?',
    title: 'ERV vs HRV: Which Ventilator Fits Your Climate',
    description: 'ERVs transfer heat and moisture; HRVs transfer heat only. Compare performance, climate fit, frost control, sizing to ASHRAE 62.2, and maintenance.',
    badge: 'Comparison', published: D, modified: D, readMin: 10, comments: true,
    intro: 'Both energy recovery ventilators (ERVs) and heat recovery ventilators (HRVs) bring in fresh air and exhaust stale air through a heat-exchange core. The difference is moisture: an ERV core also moves water vapor between the airstreams.',
    blocks: [
      { type: 'figure', diagram: 'erv-hrv', caption: 'Balanced ventilation: outdoor air and exhaust air cross in the core without mixing. An HRV core exchanges heat; an ERV core exchanges heat and moisture.' },
      { type: 'h2', id: 'difference', text: 'The core difference' },
      { type: 'table', head: ['Feature', 'HRV', 'ERV'], rows: [
        ['Transfers', 'Sensible heat only', 'Sensible heat and moisture (latent)'],
        ['HVI rating to compare', 'Sensible recovery efficiency (SRE)', 'Total recovery efficiency (TRE) and SRE'],
        ['Winter indoor humidity', 'Lowers it (exhausts moist air)', 'Retains some moisture'],
        ['Summer humid outdoor air', 'Brings moisture in', 'Rejects part of the incoming moisture'],
        ['Condensate drain', 'Required', 'Usually not required'],
        ['Frost control', 'Needed in cold climates', 'Needed at lower temperatures, varies by core'],
      ] },
      { type: 'h2', id: 'climate', text: 'Choosing by climate' },
      { type: 'ul', items: [
        'Hot-humid climates: an ERV reduces the moisture brought in by ventilation, easing the AC’s latent load. It is not a dehumidifier.',
        'Cold climates with dry winters: an ERV helps keep indoor humidity from falling too low.',
        'Cold climates where the house is too humid in winter (tight houses, many occupants): an HRV removes more moisture.',
        'Mixed climates: either works; ERVs are often preferred for year-round comfort.',
      ] },
      { type: 'ad' },
      { type: 'h2', id: 'sizing', text: 'Sizing the ventilation rate' },
      { type: 'p', text: 'Size continuous airflow to ASHRAE 62.2 (or your local code). The 2016 and later editions use the floor area and number of bedrooms. Choose a unit whose rated efficiency is listed at that airflow, not just at its maximum.' },
      { type: 'formula', lines: ['Qtot = 0.03 × Afloor + 7.5 × (Nbr + 1)'], where: 'Example: 2,000 ft² with 3 bedrooms → 60 + 30 = 90 CFM.' },
      { type: 'h2', id: 'install', text: 'Installation and maintenance' },
      { type: 'ul', items: [
        'Fully ducted systems with dedicated supply and exhaust ducts perform best; simplified installs that share the air handler ductwork need interlocked fan control.',
        'Balance supply and exhaust airflow with the manufacturer’s procedure.',
        'Clean or replace filters every few months; clean HRV cores per the manual. Many ERV cores must not be washed in water.',
      ] },
    ],
    faqs: [
      { q: 'Does an ERV dehumidify?', a: 'No. It reduces how much outdoor moisture ventilation adds, but it cannot remove moisture generated inside. Use the AC or a dehumidifier for that.' },
      { q: 'Can an HRV or ERV replace a bathroom fan?', a: 'Some systems are designed with bathroom exhaust pickups and boost controls. Check that the design meets the local exhaust requirements.' },
    ],
    references: ['ANSI/ASHRAE Standard 62.2-2016', 'Home Ventilating Institute (HVI) Publication 920 certified product directory', 'US DOE Building America Solution Center: balanced ventilation'],
    related: [{ href: '/tools/ventilation-rate-calculator', label: 'Ventilation Rate Calculator' }, { href: '/tools/air-changes-per-hour-calculator', label: 'ACH Calculator' }, { href: '/climate-moisture/humidity/ideal-indoor-humidity', label: 'Ideal Indoor Humidity' }],
  },

  '/indoor-air-quality/air-filters/merv-ratings': {
    seoTitle: 'MERV Ratings Explained: ASHRAE 52.2 Filter Chart',
    title: 'MERV Ratings Explained (ASHRAE 52.2 Chart)',
    description: 'What MERV 8, 11, 13 and 16 filters capture by particle size, how MERV compares with FPR and HEPA, and how to choose a filter your HVAC blower can handle.',
    badge: 'Educational Guide', published: D, modified: D, readMin: 9, comments: true,
    intro: 'MERV — Minimum Efficiency Reporting Value — rates how well an HVAC filter captures particles from 0.3 to 10 microns, on a scale of 1 to 16, under ASHRAE Standard 52.2.',
    blocks: [
      { type: 'h2', id: 'chart', text: 'MERV chart by particle size' },
      { type: 'table', caption: 'Minimum average efficiency per ASHRAE 52.2-2017. E1 = 0.3–1.0 µm, E2 = 1.0–3.0 µm, E3 = 3.0–10 µm.', head: ['MERV', 'E1', 'E2', 'E3'], rows: [
        ['1–4', '—', '—', 'below 20% (arrestance-based)'], ['5', '—', '—', '≥ 20%'], ['6', '—', '—', '≥ 35%'], ['7', '—', '—', '≥ 50%'], ['8', '—', '≥ 20%', '≥ 70%'],
        ['9', '—', '≥ 35%', '≥ 75%'], ['10', '—', '≥ 50%', '≥ 80%'], ['11', '≥ 20%', '≥ 65%', '≥ 85%'], ['12', '≥ 35%', '≥ 80%', '≥ 90%'],
        ['13', '≥ 50%', '≥ 85%', '≥ 90%'], ['14', '≥ 75%', '≥ 90%', '≥ 95%'], ['15', '≥ 85%', '≥ 90%', '≥ 95%'], ['16', '≥ 95%', '≥ 95%', '≥ 95%'],
      ] },
      { type: 'h2', id: 'choose', text: 'Choosing a MERV rating' },
      { type: 'ul', items: [
        'MERV 8: protects equipment and catches pollen and dust mite debris.',
        'MERV 11: adds meaningful capture of pet dander and finer dust.',
        'MERV 13: captures at least half of 0.3–1 µm particles such as smoke; ASHRAE has recommended MERV 13 or the highest the system can accommodate for infection-risk reduction.',
        'MERV 14–16: mostly commercial; check blower capacity carefully before using at home.',
      ] },
      { type: 'callout', tone: 'note', title: 'Airflow matters more than the number', text: 'A higher MERV filter that chokes airflow can raise static pressure, cut capacity and even reduce filtration because less air passes through it. Deeper (4–5 in.) media filters give high MERV with low resistance.' },
      { type: 'ad' },
      { type: 'h2', id: 'other-ratings', text: 'MERV vs FPR, MPR and HEPA' },
      { type: 'p', text: 'FPR (Home Depot) and MPR (3M) are retailer scales that do not map one-to-one to MERV. HEPA is a different standard: at least 99.97% capture at 0.3 µm under US DOE criteria. Most residential air handlers cannot push air through true HEPA media; HEPA is used in portable purifiers and dedicated bypass units.' },
    ],
    faqs: [
      { q: 'Is MERV 13 too restrictive for my furnace?', a: 'It depends on filter depth and your system’s static pressure. Measure static pressure before and after the change, or use a 4 in. or deeper MERV 13 filter.' },
      { q: 'How often should I change a MERV 11 filter?', a: 'Follow the filter maker’s interval — commonly 1–3 months for 1 in. filters and 6–12 months for 4–5 in. media — and check it monthly at first.' },
    ],
    references: ['ANSI/ASHRAE Standard 52.2-2017', 'US EPA, Guide to Air Cleaners in the Home', 'US DOE-STD-3020 (HEPA filters)'],
    related: [{ href: '/airflow-ducts/static-pressure/external-static-pressure', label: 'External Static Pressure' }, { href: '/tools/static-pressure-calculator', label: 'Static Pressure Calculator' }],
  },

  '/climate-moisture/humidity/ideal-indoor-humidity': {
    seoTitle: 'Ideal Indoor Humidity Levels by Season (30–50%)',
    title: 'Ideal Indoor Humidity Levels by Season',
    description: 'The recommended indoor relative humidity range, why winter targets drop with outdoor temperature, and basement and bedroom humidity targets.',
    badge: 'Educational Guide', published: D, modified: D, readMin: 7, comments: true,
    intro: 'For most homes, indoor relative humidity between about 30% and 50% balances comfort, health and building durability. The US EPA advises keeping it below 60%.',
    blocks: [
      { type: 'figure', diagram: 'humidity-band', caption: 'Recommended indoor relative humidity band. Mold and dust mites thrive at the high end; dryness and static are problems at the low end.' },
      { type: 'h2', id: 'range', text: 'Recommended ranges' },
      { type: 'table', head: ['Space or season', 'Target RH', 'Why'], rows: [
        ['Living spaces, general', '30–50%', 'Comfort; limits dust mites and mold'],
        ['Summer', 'Below 50–55%', 'Comfort at higher thermostat settings; mold prevention'],
        ['Winter, cold climates', 'Often 30–40%', 'Prevents condensation on windows and in walls'],
        ['Basements and crawl spaces', 'Below 50–60%', 'Musty odors and mold rise above 60%'],
      ] },
      { type: 'h2', id: 'winter', text: 'Why winter targets drop' },
      { type: 'p', text: 'Cold window glass and wall surfaces cool the air next to them. If that air reaches its dew point, water condenses. The colder it is outside, the lower the indoor humidity your windows can tolerate, so many homes need to aim near 30% during cold snaps.' },
      { type: 'h2', id: 'measure', text: 'Measuring humidity' },
      { type: 'p', text: 'Inexpensive digital hygrometers are typically accurate to a few percentage points. Place one away from bathrooms and kitchens and compare two units if readings look wrong.' },
      { type: 'ad' },
      { type: 'h2', id: 'control', text: 'Controlling humidity' },
      { type: 'ul', items: [
        'Too humid: run bath and kitchen exhaust, fix water leaks and drainage, use the AC’s dehumidify mode or a dehumidifier.',
        'Too dry: reduce air leakage first, then add a humidifier with a humidistat; avoid over-humidifying in winter.',
      ] },
    ],
    faqs: [
      { q: 'What humidity is best for sleeping?', a: 'Most guidance points to the same 30–50% range; very dry air can irritate airways and very humid air feels stuffy.' },
      { q: 'Is 60% humidity too high indoors?', a: 'It is the upper limit the EPA recommends. Staying below it reduces the risk of mold growth.' },
    ],
    references: ['US EPA, A Brief Guide to Mold, Moisture and Your Home', 'ASHRAE Standard 55, Thermal Environmental Conditions for Human Occupancy'],
    related: [{ href: '/tools/dehumidifier-size-calculator', label: 'Dehumidifier Size Calculator' }, { href: '/ventilation/erv-hrv/erv-vs-hrv', label: 'ERV vs HRV' }],
  },
'/heating-cooling/hvac-basics/what-is-btu': {
    seoTitle: 'What Is a BTU? BTUs in Heating and Cooling Explained',
    title: 'What Is a BTU? BTUs in Heating & Cooling',
    description: 'A BTU is the heat needed to raise one pound of water by 1 °F. See how BTU/h, tons and kW relate, and what BTU ratings on furnaces and ACs mean.',
    badge: 'Educational Guide', published: D, modified: D, readMin: 6, comments: true,
    intro: 'A British thermal unit (BTU) is the amount of heat needed to raise the temperature of one pound of water by one degree Fahrenheit. HVAC equipment is rated in BTU per hour (BTU/h), a rate of heat flow.',
    blocks: [
      { type: 'h2', id: 'units', text: 'BTU, BTU/h, tons and kW' },
      { type: 'table', head: ['Quantity', 'Equals'], rows: [
        ['1 BTU', '1,055 joules (energy)'], ['1 kWh', '3,412 BTU'], ['1 ton of cooling', '12,000 BTU/h'], ['1 kW (rate)', '3,412 BTU/h'], ['1 therm of gas', '100,000 BTU'],
      ] },
      { type: 'p', text: 'When an air conditioner is called a “24,000 BTU unit”, it means 24,000 BTU/h of cooling capacity — 2 tons. A ton is defined from the heat absorbed by melting one short ton of ice over 24 hours.' },
      { type: 'h2', id: 'ratings', text: 'Reading BTU ratings on equipment' },
      { type: 'ul', items: [
        'Furnaces list input BTU/h (fuel burned) and output BTU/h. Output = input × AFUE at steady state; an 80,000 BTU/h input, 96% AFUE furnace delivers about 76,800 BTU/h.',
        'Air conditioners and heat pumps list nominal cooling BTU/h at AHRI rating conditions; actual capacity changes with outdoor temperature and airflow.',
        'Heat pump heating capacity falls as outdoor temperature drops; check the 17 °F and 5 °F capacities in the product data.',
      ] },
      { type: 'ad' },
      { type: 'h2', id: 'sizing', text: 'BTUs and sizing' },
      { type: 'p', text: 'Rules of thumb such as “one ton per 500 ft²” ignore insulation, windows, air leakage and climate. Room units can use the ENERGY STAR chart; whole-house equipment should be selected from an ACCA Manual J load calculation and Manual S.' },
    ],
    faqs: [
      { q: 'How many BTUs in a ton?', a: '12,000 BTU per hour.' },
      { q: 'How do I convert BTU to kWh?', a: 'Divide BTU by 3,412.14. For example, 34,121 BTU is 10 kWh.' },
    ],
    references: ['NIST Special Publication 811', 'AHRI Standard 210/240', 'ACCA Manual J and Manual S'],
    related: [{ href: '/tools/hvac-unit-converter', label: 'BTU to Tons Converter' }, { href: '/tools/btu-calculator', label: 'BTU Calculator' }, { href: '/heating-cooling/hvac-basics/efficiency-ratings', label: 'Efficiency Ratings' }],
  },

  '/heating-cooling/hvac-basics/efficiency-ratings': {
    seoTitle: 'SEER2, EER2, HSPF2 and AFUE Efficiency Ratings Explained',
    title: 'SEER2, EER2, HSPF2 & AFUE Efficiency Ratings',
    description: 'What SEER2, EER2, HSPF2 and AFUE measure, how the 2023 DOE test change affects ratings, and how to compare air conditioners, heat pumps and furnaces.',
    badge: 'Engineering Guide', published: D, modified: D, readMin: 9, comments: true,
    intro: 'HVAC efficiency ratings describe how much heating or cooling you get per unit of energy under a standard test. Since January 1, 2023, US cooling and heat pump ratings use the M1 test procedure and carry a “2” suffix.',
    blocks: [
      { type: 'h2', id: 'ratings', text: 'What each rating measures' },
      { type: 'table', head: ['Rating', 'Applies to', 'Definition'], rows: [
        ['SEER2', 'AC and heat pump cooling', 'Seasonal cooling BTU per watt-hour'],
        ['EER2', 'AC and heat pump cooling', 'Cooling BTU per watt-hour at a single hot condition (95 °F outdoor)'],
        ['HSPF2', 'Heat pump heating', 'Seasonal heating BTU per watt-hour'],
        ['AFUE', 'Furnaces and boilers', 'Percent of annual fuel energy delivered as heat'],
        ['COP', 'Heat pumps (instantaneous)', 'Heat output ÷ electrical input, unitless'],
      ] },
      { type: 'h2', id: 'm1', text: 'SEER vs SEER2' },
      { type: 'p', text: 'The M1 test uses higher external static pressure (0.5 in. w.c. for most ducted systems instead of 0.1), closer to real duct systems. The same equipment therefore rates lower in SEER2 than it did in SEER — roughly 4–5% for typical ducted split systems.' },
      { type: 'h2', id: 'minimums', text: '2023 federal minimums (split systems)' },
      { type: 'table', caption: 'Check current DOE rules and your state for updates.', head: ['Equipment', 'North region', 'Southeast & Southwest'], rows: [
        ['Split AC, under 45,000 BTU/h', '13.4 SEER2', '14.3 SEER2'],
        ['Split AC, 45,000 BTU/h and up', '13.4 SEER2', '13.8 SEER2'],
        ['Split heat pump', '14.3 SEER2 / 7.5 HSPF2', '14.3 SEER2 / 7.5 HSPF2'],
      ] },
      { type: 'ad' },
      { type: 'h2', id: 'compare', text: 'Comparing efficiency across fuels' },
      { type: 'p', text: 'To compare a heat pump with a gas furnace, convert both to cost per million BTU of delivered heat using your utility rates: electricity cost per kWh × 293.07 ÷ COP, versus gas cost per therm × 10 ÷ AFUE.' },
      { type: 'formula', lines: ['$/MMBtu (heat pump) = ($/kWh × 293.07) ÷ COP', '$/MMBtu (gas) = ($/therm × 10) ÷ AFUE'] },
    ],
    faqs: [
      { q: 'Is a higher SEER2 always worth it?', a: 'Savings depend on cooling hours and electricity price. Use the SEER2 savings calculator with your own numbers, and remember installation quality and airflow affect real efficiency.' },
      { q: 'What is a good AFUE?', a: 'Condensing gas furnaces are 90–98% AFUE; non-condensing furnaces are typically 80%.' },
    ],
    references: ['US DOE, 10 CFR 430 Subpart B Appendix M1', 'US DOE energy conservation standards for residential central air conditioners and heat pumps (2017 final rule, effective 2023)', 'AHRI Directory of Certified Product Performance'],
    related: [{ href: '/tools/seer-savings-calculator', label: 'SEER2 Savings Calculator' }, { href: '/heating-cooling/hvac-basics/what-is-btu', label: 'What Is a BTU?' }],
  },
};

const MERGED: Record<string, Article> = { ...CORE, ...WAVE1A, ...WAVE1B, ...WAVE1C, ...WAVE2A, ...EXP1, ...EXP2, ...EXP3, ...EXP4, ...EXP5, ...EXP6, ...EXP7, ...EXP8, ...EXP9, ...NEW1, ...NEW2, ...NEW3, ...NEW4, ...NEW5, ...NEW6, ...NEW7, ...NEW8, ...NEW9, ...NEW10, ...NEW11, ...NEW12, ...NEW13, ...NEW14, ...NEW15, ...NEW16, ...NEW17, ...NEW18, ...NEW19, ...NEW20, ...NEW21, ...NEW22, ...NEW23, ...NEW24, ...NEW25, ...NEW26, ...NEW27, ...NEW28, ...NEW29, ...NEW30, ...NEW31, ...NEW32, ...NEW33, ...NEW34, ...NEW35, ...NEW36, ...NEW37, ...NEW38, ...NEW39, ...NEW40, ...NEW41, ...NEW42, ...NEW43, ...NEW44, ...NEW45, ...NEW46, ...NEW47, ...NEW48, ...NEW49, ...NEW50, ...NEW51, ...NEW52, ...NEW53, ...NEW54, ...NEW55, ...NEW56, ...NEW57, ...NEW58, ...NEW59, ...NEW60, ...NEW61, ...NEW62, ...NEW63, ...NEW64, ...NEW65, ...NEW66, ...NEW67, ...NEW68, ...NEW69, ...NEW70, ...NEW71, ...NEW72, ...NEW73, ...NEW74, ...NEW75, ...NEW76 };

/** All articles, with key takeaways attached where they are kept separately. */
export const ARTICLES: Record<string, Article> = Object.fromEntries(
  Object.entries(MERGED).map(([u, a]) => {
    const withKeys = a.keyPoints || !KEY_POINTS[u] ? a : { ...a, keyPoints: KEY_POINTS[u] };
    return [u, EXTRA_SECTIONS[u] ? { ...withKeys, blocks: [...withKeys.blocks, ...EXTRA_SECTIONS[u]] } : withKeys];
  }),
);
