/**
 * Hub copy for the 7 category pages and 33 section pages: a search title, a meta description and an intro that
 * says what the section covers and which numbers matter. Figures are the published values used in the guides
 * themselves (ASHRAE, ACCA, EPA, DOE); nothing here is a product claim.
 */
export type HubCopy = { title: string; description: string; intro: string; start?: string[] };

export const CATEGORY_HUBS: Record<string, HubCopy> = {
  'heating-cooling': {
    title: 'Heating & Cooling Systems: Sizing, Types & Costs',
    description: 'Heat pumps, furnaces, boilers, central and room AC, mini-splits and space heaters: how each works, how to size it with Manual J, and what it costs.',
    intro: 'Every heating or cooling decision comes back to three numbers: the design load in Btu/h from a room-by-room Manual J calculation, the seasonal efficiency (SEER2, HSPF2, AFUE or COP), and the installed cost. These guides explain how heat pumps, gas and oil furnaces, boilers and radiant floors, central and room air conditioners, ductless mini-splits and space heaters work, then size, compare and price them the way contractors do.',
    start: ['/heating-cooling/sizing-costs/manual-j-load-calculation', '/heating-cooling/heat-pumps/heat-pump-vs-furnace', '/tools/btu-calculator'],
  },
  'hvac-troubleshooting': {
    title: 'HVAC Troubleshooting & Maintenance Guides',
    description: 'Symptom-to-cause HVAC troubleshooting for AC, furnace, heat pump and boiler problems, with safe homeowner checks and maintenance schedules.',
    intro: 'Most no-cool and no-heat calls trace back to a short list: a tripped breaker or condensate float switch, a clogged filter, a failed run capacitor, a frozen evaporator coil or a dirty flame sensor. These guides go from symptom to cause in the order a technician checks, mark which steps are safe for homeowners and which need a licensed technician (refrigerant, gas and line-voltage work), and pair each fault with the maintenance task that prevents it.',
    start: ['/hvac-troubleshooting/ac-problems/ac-not-working', '/hvac-troubleshooting/heating-problems/furnace-not-working', '/resources/hvac-maintenance-checklist'],
  },
  'indoor-air-quality': {
    title: 'Indoor Air Quality: Filters, Purifiers & Gas Safety',
    description: 'MERV ratings, HEPA and CADR sizing, PM2.5, VOCs and mold, plus carbon monoxide, smoke and gas leak alarms, explained with EPA and ASHRAE data.',
    intro: 'The EPA ranks the fixes for poor indoor air in a fixed order: control the source, ventilate, then filter. This section follows that order. It covers the pollutants that matter indoors (PM2.5, VOCs and formaldehyde, mold, CO2 as a ventilation marker), how to read MERV ratings and filter pressure drop, how to size a portable purifier from its CADR, and where carbon monoxide, smoke and natural gas alarms must go.',
    start: ['/indoor-air-quality/air-filters/merv-ratings', '/indoor-air-quality/air-purifiers/cadr-room-size', '/indoor-air-quality/gas-safety/carbon-monoxide-detectors'],
  },
  'climate-moisture': {
    title: 'Humidity & Moisture Control: RH, Dew Point, Dehumidifiers',
    description: 'Relative humidity, dew point and psychrometrics, plus dehumidifier and humidifier sizing, condensation and crawl space and basement moisture control.',
    intro: 'The EPA advises keeping indoor relative humidity below 60%, ideally 30–50%, to limit mold and dust mites. Hitting that range means understanding dew point and humidity ratio, not just the percentage on a hygrometer. These guides cover the psychrometrics, size dehumidifiers in pints per day and humidifiers in gallons per day, explain why windows and ducts sweat, and show how to dry basements and encapsulate crawl spaces.',
    start: ['/climate-moisture/humidity/ideal-indoor-humidity', '/tools/dehumidifier-size-calculator', '/climate-moisture/humidity/psychrometric-chart'],
  },
  'hvac-equipment': {
    title: 'HVAC Equipment & Components: Coils, Controls, Fans',
    description: 'Evaporator and condenser coils, refrigerants, TXVs, blowers, thermostats, capacitors, pumps and test instruments: what each part does and how to check it.',
    intro: 'This section takes the system apart. It explains the refrigerant circuit component by component (compressor, condenser, metering device, evaporator and line set), the move from R-410A to lower-GWP A2L refrigerants such as R-454B and R-32, the blowers and fan laws that set airflow, the thermostats, sensors and capacitors that control it, and the manometers, combustion analyzers and recovery machines used to test it.',
    start: ['/hvac-equipment/coils-refrigerant/refrigeration-cycle', '/hvac-equipment/coils-refrigerant/refrigerants', '/hvac-equipment/controls/thermostat-wiring'],
  },
  'airflow-ducts': {
    title: 'Airflow & Duct Design: CFM, Static Pressure, Sizing',
    description: 'CFM per ton, duct sizing charts, friction rate, total effective length, static pressure and air balancing, with calculators built on ACCA Manual D.',
    intro: 'Airflow is where many residential systems lose capacity. Most blowers are rated around 0.5 in. w.c. of total external static pressure; undersized returns, restrictive filters and long flex runs push systems past that and cut airflow below the roughly 350–400 CFM per ton a cooling coil needs. These guides and calculators cover CFM, duct sizing by friction rate and velocity, total effective length, grilles and zoning, and how to measure and balance a duct system.',
    start: ['/airflow-ducts/static-pressure/external-static-pressure', '/tools/duct-size-calculator', '/airflow-ducts/duct-design/cfm-per-ton'],
  },
  ventilation: {
    title: 'Ventilation Systems: ERV, HRV, Exhaust & ASHRAE 62.2',
    description: 'Whole-house ventilation rates under ASHRAE 62.2, ERV vs HRV, bathroom and kitchen exhaust, makeup air, attic ventilation and blower door testing.',
    intro: 'ASHRAE Standard 62.2 sets continuous whole-house ventilation for a dwelling at 0.03 CFM per square foot of floor area plus 7.5 CFM per occupant (bedrooms plus one), and asks for bathroom exhaust of 50 CFM on demand or 20 CFM continuous. These guides show how to meet those rates with exhaust-only, supply or balanced systems, when an ERV or HRV pays off, how makeup air and the stack effect change house pressure, and how attics are vented.',
    start: ['/resources/ashrae-62.2-ventilation-table', '/ventilation/erv-hrv/erv-vs-hrv', '/tools/ventilation-rate-calculator'],
  },
};

export const SUB_HUBS: Record<string, HubCopy> = {
  // Heating & cooling
  'heating-cooling/mini-splits': {
    title: 'Ductless Mini-Splits: Types, Sizing, Zones & Install',
    description: 'How ductless mini-split heat pumps work, wall, cassette and ducted indoor units, multi-zone limits, sizing in Btu/h, installation steps and costs.',
    intro: 'A mini-split is an inverter heat pump with no main duct system: refrigerant lines run from one outdoor unit to one or more indoor heads, each sized to its room. Common single-zone sizes run from 6,000 to 36,000 Btu/h. These guides cover indoor unit types, single- versus multi-zone trade-offs (including turndown and oversized heads in small rooms), how a mini-split compares with a ducted heat pump, and what a correct installation involves.',
  },
  'heating-cooling/sizing-costs': {
    title: 'HVAC Sizing & Cost Guides: Manual J, Tonnage, Prices',
    description: 'Manual J load calculations, Manual S equipment selection, AC tonnage, BTU sizing, and replacement costs for AC, heat pumps, furnaces, coils and boilers.',
    intro: 'Correct sizing starts with a Manual J load calculation, not square-foot rules: the same 2,000 ft² house can need 1.5 tons or 4 tons depending on climate, insulation, windows and air leakage. Manual S then matches equipment to that load at design conditions. This section walks through both, gives load and tonnage calculators, and breaks down what replacement AC systems, heat pumps, furnaces, coils, mini-splits and boilers cost and why quotes vary.',
  },
  'heating-cooling/hvac-basics': {
    title: 'HVAC Basics & Thermodynamics: BTU, SEER2, Heat Transfer',
    description: 'What HVAC is, system types, BTU and tons, SEER2, HSPF2 and AFUE ratings, plus heat transfer, specific heat, latent heat and steam tables.',
    intro: 'The fundamentals behind every other guide on the site. One ton of cooling is 12,000 Btu/h; one Btu raises one pound of water by 1°F; SEER2, HSPF2 and AFUE each measure efficiency over a different test cycle. Beyond the vocabulary, this section collects the engineering basics: conduction, convection and radiation, R-values and U-factors, specific and latent heat, degree days, the laws of thermodynamics and reference tables for heat-transfer work.',
  },
  'heating-cooling/air-conditioners': {
    title: 'Air Conditioners: Central, Window, Portable & Garage AC',
    description: 'How central air conditioning works, window and through-the-wall units, portable AC (single vs dual hose), ventless coolers, garage AC and brand comparisons.',
    intro: 'Air conditioners differ mainly in where the heat goes and how well the unit seals. A central split system rejects heat outdoors through a condensing unit; a window unit does the same through a sealed sleeve; a single-hose portable exhausts conditioned air and draws hot air back in through leaks. These guides explain each type, rate them by real capacity rather than nameplate Btu, and cover evaporative coolers and units for garages.',
  },
  'heating-cooling/furnaces': {
    title: 'Furnaces: Types, AFUE, Gas vs Oil and Brands',
    description: 'How gas, propane and oil furnaces work, single-stage vs two-stage vs modulating, 80% vs 95% AFUE condensing furnaces, venting and brand comparisons.',
    intro: 'A furnace burns gas, propane or oil and moves the heat into house air through a sealed heat exchanger. Federal minimums and the efficiency choice split furnaces into non-condensing units around 80% AFUE that vent through metal flues and condensing units of 90% AFUE and higher that vent through PVC and drain condensate. These guides cover burner and blower staging, venting, oil furnaces and how the major brands compare.',
  },
  'heating-cooling/heat-pumps': {
    title: 'Heat Pumps: Air-Source, Cold-Climate, Geothermal & Costs',
    description: 'How heat pumps move heat, COP and balance point, cold-climate and dual-fuel systems, geothermal and air-to-water heat pumps, installation and repair.',
    intro: 'A heat pump moves heat instead of making it, so it can deliver 2 to 4 units of heat for each unit of electricity. Capacity and COP both fall as outdoor temperature drops, which is why the balance point, defrost and backup heat matter. These guides explain the cycle and reversing valve, compare heat pumps with furnaces, cover cold-climate, dual-fuel, geothermal and air-to-water designs, and walk through installation and common faults.',
  },
  'heating-cooling/space-heaters': {
    title: 'Space Heaters: Infrared, Oil-Filled, Wall & Garage',
    description: 'Space heater sizing and safety, infrared vs oil-filled vs ceramic, electric wall heaters, bathroom heaters and garage heaters with real operating costs.',
    intro: 'Every plug-in resistance heater turns 1 watt into 3.412 Btu/h, so a 1,500 W heater delivers about 5,100 Btu/h whatever its shape or price. What differs is how that heat reaches people (radiant versus convective), how safe the unit is (UL 1278 listing, tip-over and overheat cutoffs) and what it costs per hour. These guides compare heater types and size heaters for bathrooms, garages and wall installations.',
  },
  'heating-cooling/boilers-radiant': {
    title: 'Boilers & Radiant Heating: Hydronic, Radiators, Floors',
    description: 'How boilers and hydronic systems work, condensing and combi boilers, radiant floor heating, baseboard, steam and hot water radiators, and snow melting.',
    intro: 'Hydronic systems heat water in a boiler and pump it to radiators, baseboard or PEX tubing in floors. Water carries about 3,500 times more heat than the same volume of air, so pipes stay small, but supply temperature decides efficiency: condensing boilers only condense with return water below about 130°F. These guides cover boiler types, radiant floor design, baseboard and radiator output, steam systems, snow melting and boiler versus furnace decisions.',
  },
  // Troubleshooting
  'hvac-troubleshooting/ac-problems': {
    title: 'AC Problems: Not Cooling, Frozen Coil, Short Cycling',
    description: 'Fix an AC that is not cooling, blowing warm air, freezing up, short cycling or leaking water, plus error codes and superheat and subcooling checks.',
    intro: 'An air conditioner that runs but does not cool usually has an airflow problem (filter, blower, frozen coil), an electrical problem (capacitor, contactor) or a refrigerant problem (low charge, restriction). These guides work through each symptom in that order, starting with checks a homeowner can make safely, and explain the superheat and subcooling readings a technician uses to confirm charge.',
  },
  'hvac-troubleshooting/maintenance': {
    title: 'HVAC Maintenance: Filters, Coils, Tune-Up Checklists',
    description: 'How to change an air filter, clean AC coils, maintain furnaces, heat pumps and boilers, what a tune-up should include, and when to repair or replace.',
    intro: 'Routine maintenance protects airflow and heat transfer, which is where efficiency is lost first. A dirty filter or matted coil raises static pressure and cuts capacity long before anything fails. These guides cover filter changes and filter direction, coil cleaning, seasonal tasks for air conditioners, furnaces, heat pumps and boilers, what a professional tune-up should include, the tools technicians use, and how to decide between repair and replacement.',
  },
  'hvac-troubleshooting/heating-problems': {
    title: 'Heating Problems: Furnace, Heat Pump & Boiler Repair',
    description: 'Troubleshoot a furnace that will not start or blows cold air, inducer and pressure switch faults, cracked heat exchangers, heat pump and boiler problems.',
    intro: 'Furnaces run a fixed safety sequence: call for heat, inducer, pressure switch, ignition, flame proof, blower. Finding where the sequence stops, usually from the control board’s LED code, narrows most no-heat problems to one part. These guides follow that sequence for gas furnaces, explain aux and emergency heat and reversing-valve faults on heat pumps, and cover boiler pressure and circulation problems and the signs of a cracked heat exchanger.',
  },
  // IAQ
  'indoor-air-quality/outdoor-air': {
    title: 'Outdoor Air Quality: AQI, Smoke, Ozone and Smog',
    description: 'How the Air Quality Index works, the 2024 PM2.5 breakpoints, why air quality gets bad, wildfire smoke and ozone, and protecting indoor air.',
    intro: 'Outdoor pollution sets the starting point for indoor air. EPA’s Air Quality Index converts ozone, fine and coarse particles, carbon monoxide, sulfur dioxide and nitrogen dioxide to one 0–500 scale, and since May 2024 PM2.5 counts as Good only up to 9.0 µg/m³. These guides explain how the index is calculated, what causes bad air days such as wildfire smoke, summer ozone and winter inversions, and how to keep indoor air clean when outdoor air is not.',
  },
  'indoor-air-quality/personal-protection': {
    title: 'Respirators, PAPRs & Fume Extractors',
    description: 'Respirator types and protection factors, PAPRs, N95 and P100 filters, cartridge colors, fit testing, and fume extractors for soldering and welding.',
    intro: 'When ventilation and source control cannot bring exposure low enough, protection moves to the worker’s breathing zone. Local exhaust such as a fume extractor captures contaminants at the source; a respirator filters what remains before it is inhaled. These guides explain the respirator types in OSHA’s standard and their assigned protection factors, how powered air-purifying respirators work and what NIOSH requires of them, and how to size and position fume extractors for soldering and welding.',
  },
  'indoor-air-quality/pollutants': {
    title: 'Indoor Air Pollutants: PM2.5, VOCs, Mold & Testing',
    description: 'What indoor air quality means, PM2.5, VOCs and formaldehyde, mold in the house, how to test indoor air and which monitor readings matter.',
    intro: 'Indoor pollutant levels are often higher than outdoors because sources sit inside a tight envelope. This section explains the pollutants worth measuring (fine particles, VOCs and formaldehyde, mold and moisture, CO2 as a ventilation indicator), the reference limits from EPA and WHO, what consumer monitors can and cannot measure, and when professional testing is worth paying for.',
  },
  'indoor-air-quality/air-filters': {
    title: 'HVAC Air Filters: MERV Ratings, Sizes, HEPA & Carbon',
    description: 'MERV 8 vs 11 vs 13, filter sizes and nominal vs actual dimensions, 1-inch vs 4-inch media, HEPA, activated carbon and washable filters compared.',
    intro: 'A filter’s MERV rating, defined in ASHRAE Standard 52.2, sets its minimum capture in three particle-size ranges; its depth and face area set how much static pressure it adds. A 4- or 5-inch media filter can reach MERV 13 with less resistance than a 1-inch MERV 8. These guides cover ratings, sizes, depth, HEPA and carbon media, washable filters and how to install a media filter cabinet.',
  },
  'indoor-air-quality/gas-safety': {
    title: 'CO & Gas Safety: CO Alarms, Gas Leaks, Smoke & CO2',
    description: 'Where to install carbon monoxide alarms, CO vs CO2, natural gas and propane leak detectors, smoke alarm types and placement, and indoor CO2 levels.',
    intro: 'Carbon monoxide has no smell, so an alarm listed to UL 2034 is the only practical warning; the International Residential Code requires one outside each sleeping area in homes with fuel-burning appliances or an attached garage, and NFPA 72 adds one on every occupiable level. This section covers CO alarm placement and what alarm levels mean, how CO differs from CO2, natural gas and propane leak detection, smoke alarm sensing types, and indoor CO2 as a ventilation check.',
  },
  'indoor-air-quality/air-purifiers': {
    title: 'Air Purifiers: CADR Sizing, Types, Brands & Evidence',
    description: 'Do air purifiers work, how to size them by CADR and room size, HEPA vs ionizers vs UV vs ozone, whole-house options, DIY boxes and brand comparisons.',
    intro: 'A portable air purifier is a fan pushing air through a filter, so its useful output is its clean air delivery rate (CADR) in CFM. AHAM’s guideline is a smoke CADR of at least two-thirds of the room’s floor area in square feet, about 5 air changes per hour in a room with an 8-ft ceiling. These guides explain the evidence, size purifiers by room, compare filtration with ionizers, UV and ozone, and test the DIY Corsi-Rosenthal box.',
  },
  'indoor-air-quality/dust': {
    title: 'Dust Control: Reduce House Dust, Purifiers & Collectors',
    description: 'Where house dust comes from and how to reduce it, which air purifiers capture dust, and how to size dust collection systems for woodworking shops.',
    intro: 'House dust is a mix of tracked-in soil, skin flakes, fibers and settled outdoor particles; most of it is too heavy to stay airborne, so cleaning, door mats and filtration at the HVAC return do more than a purifier alone. This section explains where dust comes from, which filters and purifiers help, and how workshop dust collectors are sized by CFM and static pressure for fine wood dust.',
  },
  // Climate & moisture
  'climate-moisture/crawl-basement': {
    title: 'Crawl Space & Basement Moisture: Encapsulation, Drying',
    description: 'Why basements and crawl spaces get damp, water seeping through walls, vapor barriers and crawl space encapsulation, sump pumps and dehumidification.',
    intro: 'Below-grade spaces get wet three ways: liquid water through walls and floors, capillary wicking through concrete, and humid summer air condensing on cool surfaces. Each needs a different fix, from grading and gutters to drainage, vapor barriers and dehumidification. These guides explain how to diagnose the source and when sealing a vented crawl space and conditioning it works better than venting.',
  },
  'climate-moisture/dehumidifiers': {
    title: 'Dehumidifiers: Sizing, Types, Basement & Whole-House',
    description: 'How dehumidifiers work, pints-per-day sizing, compressor vs desiccant, whole-house, basement, bathroom and garage units, and fixes when one stops working.',
    intro: 'Dehumidifier capacity is rated in pints per day under the DOE’s 2019 test at 65°F and 60% RH, which gives lower numbers than the older 80°F rating for the same machine. Real output depends on temperature: compressor units slow down in cold basements, where desiccant units keep working. These guides size dehumidifiers for basements, crawl spaces, bathrooms and garages and cover ducted whole-house units.',
  },
  'climate-moisture/humidifiers': {
    title: 'Humidifiers: Ultrasonic vs Evaporative & Whole-House',
    description: 'Compare ultrasonic, evaporative and steam humidifiers, size room and whole-house humidifiers, and avoid white dust, mold and window condensation.',
    intro: 'Winter air needs added moisture because cold outdoor air holds little water: air at 20°F and 70% RH heated to 70°F drops to roughly 10% RH. Humidifiers add it in three ways: evaporation through a wick, ultrasonic misting, or steam. These guides compare the types on output, white dust and hygiene, size room and whole-house units, and explain how to set a target that avoids window condensation.',
  },
  'climate-moisture/humidity': {
    title: 'Humidity Basics: RH, Dew Point, Psychrometric Chart',
    description: 'Relative humidity vs dew point, ideal indoor humidity by season, how to raise or lower humidity, condensation, wet-bulb temperature and the psychrometric chart.',
    intro: 'Relative humidity is a ratio that changes with temperature; dew point and humidity ratio measure the actual water in the air. That distinction explains condensation, why humidity jumps when a room cools, and how an air conditioner removes moisture. This section covers ideal indoor humidity by season, raising and lowering it, wet-bulb temperature, the psychrometric chart and the air and water property tables behind the calculators.',
  },
  // Equipment
  'hvac-equipment/coils-refrigerant': {
    title: 'Coils & Refrigerants: Evaporator, Condenser, TXV, R-454B',
    description: 'The refrigeration cycle, evaporator and condenser coils, TXVs, compressors and line sets, plus refrigerant types, PT charts, R-22 and A2L refrigerants.',
    intro: 'The refrigerant circuit is four parts and a set of pipes: a compressor raises pressure, the condenser rejects heat, a metering device (TXV or fixed orifice) drops pressure, and the evaporator absorbs heat from indoor air. These guides explain each part, the line set that joins them, pressure-temperature charts, sensible heat ratio, and the refrigerant changes from R-22 to R-410A to the A2L refrigerants R-454B and R-32.',
  },
  'hvac-equipment/instruments': {
    title: 'HVAC Test Instruments, Serial Numbers & Unit Converter',
    description: 'Manometers, combustion analyzers, gas monitors and refrigerant recovery machines, plus how to read HVAC serial numbers by brand and convert HVAC units.',
    intro: 'Good diagnosis depends on measured numbers: static pressure from a manometer, flue O2 and CO from a combustion analyzer, refrigerant pressures and temperatures. This section explains how those instruments work and what readings mean, how recovery machines handle refrigerant under EPA Section 608, how to date equipment from Carrier, Trane, Lennox, Goodman and York serial numbers, and includes a unit converter and glossary.',
  },
  'hvac-equipment/air-handlers': {
    title: 'Air Handlers, Blowers & Fan Laws: How Airflow Is Made',
    description: 'What an air handler is, PSC vs ECM blower motors, fan coil units, packaged units, and the fan laws for CFM, pressure and power with a calculator.',
    intro: 'The blower sets how much air a system moves, and the fan laws set what happens when speed changes: airflow rises in proportion to speed, pressure with its square and power with its cube. These guides explain air handlers and fan coils, PSC and ECM blower motors and their airflow tables, packaged units that put everything in one cabinet, and include a fan law calculator.',
  },
  'hvac-equipment/controls': {
    title: 'Thermostats & HVAC Controls: Wiring, Settings, Sensors',
    description: 'Thermostat types and wiring colors (R, C, W, Y, G, O/B), C-wire fixes, smart and Honeywell thermostats, best settings, sensors, capacitors and wiring diagrams.',
    intro: 'Low-voltage controls run on 24 V from the equipment transformer: R is power, C is common, and W, Y, G and O/B call for heat, cooling, fan and reversing valve. Knowing those terminals solves most thermostat installs and many no-heat or no-cool faults. These guides cover thermostat types and settings, smart thermostats and the C-wire, humidity and temperature sensors, run capacitors and reading HVAC wiring diagrams.',
  },
  'hvac-equipment/pumps-piping': {
    title: 'Pumps, Valves & Piping: Pump Types, NPSH, Cv, Pipe Sizes',
    description: 'Centrifugal and positive displacement pumps, pump curves and NPSH, valve flow coefficient (Cv), and Schedule 40 pipe dimensions for hydronic systems.',
    intro: 'Hydronic and chilled-water systems depend on the same few relationships: a pump delivers flow where its curve crosses the system curve, it cavitates when available NPSH falls below required NPSH, and a valve’s Cv sets its pressure drop at a given flow. These references cover pump types and selection, NPSH, control valve sizing and Schedule 40 pipe dimensions.',
  },
  // Airflow & ducts
  'airflow-ducts/duct-design': {
    title: 'Duct Design & Sizing: CFM, Friction Rate, Duct Charts',
    description: 'What CFM is, CFM per ton, duct size charts and calculators, friction rate and total effective length, flex vs metal duct, and the fluid mechanics behind them.',
    intro: 'A few duct design principles do most of the work: size each duct for the airflow its rooms need, keep the friction rate within what the blower can deliver, keep velocities low enough to be quiet, and seal and insulate what you build. Residential duct design under ACCA Manual D divides the blower’s available static pressure by the total effective length of the longest run to get a friction rate, then sizes each duct for its CFM at that rate. These guides explain CFM and CFM per ton, duct size charts, equivalent lengths of fittings, flex versus metal duct and velocity pressure, with the fluid mechanics references (Reynolds number, Moody chart, Bernoulli) behind the calculators.',
  },
  'airflow-ducts/duct-care': {
    title: 'Duct Leakage, Insulation, Mold & Replacement Cost',
    description: 'How to test duct leakage, insulate ducts in attics and crawl spaces, deal with mold in air ducts, and what ductwork replacement costs.',
    intro: 'Ducts in attics and crawl spaces lose energy two ways: conduction through thin insulation and leakage at seams and connections. Energy codes now cap duct leakage at a measured CFM per 100 ft² of floor area at 25 Pa, and the IECC requires R-8 insulation on attic supply ducts 3 in. and larger. These guides cover leakage testing, insulation, mold in ducts and when replacement makes sense.',
  },
  'airflow-ducts/air-distribution': {
    title: 'Air Distribution Systems: Grilles, Diffusers, Returns, Zoning',
    description: 'Air distribution systems explained: supply diffusers and return grilles, return and transfer grille sizing, inline duct fans, VAV boxes and HVAC zoning.',
    intro: 'Air distribution systems are the parts of an HVAC system that deliver conditioned air into rooms and bring it back: supply ducts and diffusers, return grilles and ducts, transfer grilles, dampers, booster fans and zoning controls. The terminals decide where air ends up. Supply diffusers set throw and mixing, return grilles set face velocity and noise, and closed bedroom doors need transfer grilles or jumper ducts so air can get back to the return. These guides size returns and transfer grilles, explain diffuser selection, inline booster fans, VAV boxes and residential zoning with dampers.',
  },
  'airflow-ducts/static-pressure': {
    title: 'Static Pressure & Air Balancing: Measure and Fix',
    description: 'How to measure total external static pressure, available static pressure for duct design, fix high static, and balance airflow room by room.',
    intro: 'Total external static pressure is the blower’s workload, measured with a manometer between the supply and return sides of the equipment. Compared with the blower table it tells you the actual airflow, and compared with the rated maximum it tells you whether the duct system is too restrictive. These guides explain how to measure it, what available static pressure means for design, and how to balance room airflow.',
  },
  // Ventilation
  'ventilation/attic-whole-house': {
    title: 'Attic Ventilation & Whole-House Fans: Sizing and NFA',
    description: 'Attic ventilation net free area (1/150 and 1/300 rules), soffit and ridge vents, baffles, whole-house fans and an attic ventilation calculator.',
    intro: 'Building codes require attic ventilation of 1 ft² of net free area per 150 ft² of attic floor, reducible to 1 per 300 when a vapor retarder or balanced upper and lower venting is used. The aim is to keep the roof deck dry and cool, not to cool the house. These guides cover vent types, insulation baffles at the eaves, whole-house fans for night cooling and a calculator for net free area.',
  },
  'ventilation/exhaust': {
    title: 'Exhaust Fans: Bathroom Fans, Range Hoods & Vent Stacks',
    description: 'Size bathroom exhaust fans and kitchen range hoods by CFM, fix a bath fan that is not working, choose exhaust fans and understand plumbing vent stacks.',
    intro: 'Local exhaust removes moisture and odors at the source. ASHRAE 62.2 asks for at least 50 CFM on demand from a bathroom fan and 100 CFM from a vented kitchen range hood, but delivered airflow depends on duct length, fittings and the termination cap, not the fan’s rating at zero pressure. These guides size bath fans and range hoods, fix weak or noisy fans, and explain plumbing vent stacks.',
  },
  'hvac-equipment/refrigeration': {
    title: 'Commercial Refrigeration: Walk-In Coolers and Freezers',
    description: 'How walk-in coolers and freezers work, DOE insulation and efficiency rules, food-safety temperatures, refrigeration loads, defrost and inside-release safety.',
    intro: 'Commercial refrigeration keeps food and products cold in restaurants, grocery stores and warehouses. A walk-in cooler holds product above freezing, typically at or below the 41°F cold-holding limit in the FDA Food Code, while a walk-in freezer runs near 0°F or colder. Federal rules set minimum insulation and efficiency for walk-ins under 3,000 square feet, and workplace safety rules require that people can always get out from inside. These guides cover how walk-in boxes and their refrigeration systems work, how loads are estimated, and how to keep them efficient and safe.',
  },
  'ventilation/fans': {
    title: 'Fans: Oscillating, Tower, Window and Industrial Fans',
    description: 'How fans cool people, oscillating and tower fans, window fans for night cooling, industrial and drum fans, fan curves, FEI and safe use.',
    intro: 'Fans cool people, not rooms: moving air speeds up heat loss from the skin, and research behind ASHRAE Standard 55 shows about 1 m/s of air movement can offset several degrees of air temperature. DOE says a ceiling fan lets you raise the thermostat about 4°F with no loss of comfort. Window fans do something different, exchanging indoor air for cooler night air. These guides cover portable, window and industrial fans, how to read airflow and power ratings, fan curves and efficiency, guarding rules and when heat is too high for fans to help.',
  },
  'ventilation/erv-hrv': {
    title: 'ERV & HRV: Energy and Heat Recovery Ventilators',
    description: 'How ERVs and HRVs work, ERV vs HRV by climate, sensible and total recovery efficiency, installation and ductwork, and ASHRAE 62.2 ventilation rates.',
    intro: 'Balanced ventilators bring in fresh air and exhaust stale air at matched rates while passing heat, and in an ERV some moisture, across a core. Sensible recovery efficiencies of 60–80% are typical. These guides explain how the cores work, which type suits which climate, how to duct and install a unit, and how to size it to ASHRAE 62.2 with the ventilation table and calculator.',
  },
  'ventilation/fundamentals': {
    title: 'Ventilation Fundamentals: Rates, Pressure, Makeup Air',
    description: 'Whole-house ventilation strategies, air changes per hour, stack effect and negative pressure, makeup air, blower door tests and dedicated outdoor air systems.',
    intro: 'A house exchanges air through leaks driven by wind, the stack effect and its own fans. Tight houses need mechanical ventilation, and big exhaust fans can depressurize them enough to backdraft atmospheric appliances. These guides explain exhaust, supply and balanced strategies, air changes per hour, blower door testing (ACH50), makeup air for range hoods and dryers, and dedicated outdoor air systems used in commercial buildings.',
  },
};
