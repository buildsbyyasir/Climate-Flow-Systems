/**
 * Key takeaways for guides whose body lives in older content files.
 * Each line restates a fact already stated and sourced in that guide's body.
 * New guides set keyPoints inline instead.
 */
export const KEY_POINTS: Record<string, string[]> = {
  '/heating-cooling/mini-splits/ductless-mini-split': [
    'Most mini-splits sold in the US are heat pumps that both heat and cool, with an indoor head in each zone and no ductwork.',
    'Size each head to its room’s calculated load: its minimum output should match mild-day demand and its maximum the design load.',
    'Single-zone systems are usually more efficient than multi-zone systems serving the same rooms.',
    'Refrigerant and electrical work require EPA Section 608 certification and code-compliant wiring.',
  ],
  '/hvac-troubleshooting/ac-problems/ac-not-working': [
    'Start with the safe checks: thermostat mode and setpoint, breaker, outdoor disconnect, filter, and condensate safety switch.',
    'A dirty filter or coil is the most common reason an AC runs but does not cool; it can also freeze the coil.',
    'If the coil is frozen, switch cooling off and run the fan for several hours before testing again.',
    'A humming outdoor unit with a still fan often points to a failed capacitor — a job for a technician.',
    'Never add refrigerant yourself; a low charge means a leak, and handling refrigerant requires EPA 608 certification.',
  ],
  '/indoor-air-quality/pollutants/mold-in-house': [
    'Mold needs moisture: fix the leak or humidity problem first, or it will return after cleaning.',
    'Mold color does not identify the species or the risk; remove any indoor mold growth.',
    'The CDC does not recommend routine mold testing — if you can see or smell it, you already know there is a problem.',
    'Never mix bleach with ammonia or other cleaners; removal and drying matter more than bleach.',
    'Keep indoor humidity low enough that cold surfaces stay above the dew point.',
  ],
  '/climate-moisture/crawl-basement/basement-moisture': [
    'Most basement leaks start outside: gutters, downspouts and grading that send water against the foundation.',
    'Water in saturated soil pushes on walls and floors; 6 ft of water depth exerts about 2.6 psi.',
    'Interior drainage with a sump manages water that gets in; exterior waterproofing keeps it out of the wall but needs excavation.',
    'Keep basement humidity below about 50–60 percent to stop musty odors and mold.',
  ],
  '/climate-moisture/crawl-basement/crawl-space-encapsulation': [
    'Vented crawl spaces in humid climates often bring in moist air that condenses on cool surfaces.',
    'A sealed crawl space needs a continuous vapor retarder plus a code-recognized moisture control: dehumidifier, conditioned supply air or exhaust.',
    'The 2018 IRC listed 70 pints per day per 1,000 ft² for dehumidifiers; the 2021 and 2024 editions require sizing per the manufacturer.',
    'Closing vents without sealing and humidity control can make moisture worse.',
    'Keep crawl space relative humidity below about 60 percent.',
  ],
  '/heating-cooling/sizing-costs/ac-tonnage': [
    'One ton of cooling equals 12,000 Btu/h, so a 3-ton AC removes about 36,000 Btu/h at rating conditions.',
    'The model number usually shows capacity in thousands of Btu/h: 024 = 2 tons, 036 = 3 tons, 060 = 5 tons.',
    'Square feet per ton rules ignore insulation, windows and air leakage; size with ACCA Manual J and Manual S.',
    'Oversized systems short-cycle and dehumidify poorly; Manual S limits single-speed cooling oversizing to about 115 percent of the load.',
    'Airflow should be about 350–450 cfm per ton, so ducts and blower must match the tonnage.',
  ],
  '/indoor-air-quality/gas-safety/carbon-monoxide-detectors': [
    'If a CO alarm sounds, get everyone outside immediately and call 911 from outside.',
    'Install alarms outside each sleeping area and on every level, following the manufacturer and local code.',
    'UL 2034 alarms sound within 60–240 minutes at 70 ppm, 10–50 minutes at 150 ppm and 4–15 minutes at 400 ppm.',
    'CO alarms do not detect natural gas or propane leaks; those need a separate gas detector.',
    'Replace alarms at the end-of-life signal or the date on the unit.',
  ],
  '/hvac-equipment/coils-refrigerant/evaporator-coil': [
    'The evaporator coil absorbs heat and condenses moisture from indoor air; in a heat pump it becomes the condenser in heating mode.',
    'Most frozen coils are caused by low airflow (dirty filter, coil or blower) or low refrigerant charge from a leak.',
    'Formicary corrosion causes tiny leaks in copper coils, often within a few years; leaking coils usually need replacement.',
    'A replacement coil must be AHRI-matched to the outdoor unit and listed for the same refrigerant.',
  ],
  '/heating-cooling/hvac-basics/what-is-hvac': [
    'HVAC stands for heating, ventilation and air conditioning; HVACR adds refrigeration.',
    'A home system combines heating and cooling equipment, ducts or piping, ventilation and controls.',
    'Ventilation is the often-missed part: ASHRAE 62.2 sets whole-house rates of 0.03 cfm per ft² plus 7.5 cfm per bedroom plus one.',
    'Bigger is not better — size equipment with a load calculation and compare efficiency ratings such as SEER2, HSPF2 and AFUE.',
  ],
  '/indoor-air-quality/air-filters/hepa-filter': [
    'A US-standard HEPA filter removes at least 99.97 percent of 0.3 µm particles; “HEPA-type” has no defined meaning.',
    'For a purifier, CADR matters more than the filter label: aim for CADR of at least 2/3 of the room’s floor area in ft².',
    'HEPA captures particles only; odors and gases need activated carbon or ventilation.',
    'Most home HVAC systems cannot take a true HEPA filter without a dedicated bypass unit; MERV 13 is the usual upgrade.',
  ],
  '/ventilation/attic-whole-house/attic-ventilation': [
    'The IRC requires 1 ft² of net free vent area per 150 ft² of attic floor, or 1 per 300 with balanced high and low venting.',
    'Install baffles at every soffit-vented rafter bay to keep at least a 1-inch air space above the insulation.',
    'Use soffit intake with one exhaust type; mixing ridge, gable or powered vents short-circuits airflow.',
    'Powered and solar attic fans usually save little energy and can pull conditioned air out of the house.',
    'Air sealing the ceiling is the most important step for a dry attic and fewer ice dams.',
  ],
  '/hvac-troubleshooting/maintenance/how-to-change-air-filter': [
    'The arrow on the filter frame points toward the furnace or air handler, away from the return.',
    'Check 1-inch filters monthly and replace every 1–3 months; 4–5 inch media filters last about 6–12 months.',
    'A clogged filter cuts airflow, raises energy use and can freeze the cooling coil.',
    'Buy by the nominal size printed on the old filter’s frame, in a MERV rating your system can handle.',
  ],
  '/heating-cooling/furnaces/furnace-types': [
    'Condensing furnaces (about 90–98% AFUE) vent through plastic pipe and need a condensate drain; 80% furnaces vent through a metal flue or chimney.',
    'Two-stage and modulating furnaces run at low fire most of the time for quieter, more even heat.',
    'Most gas furnaces can run on propane with the manufacturer’s conversion kit, installed and tested by a qualified technician.',
    'A federal 95% AFUE rule for new non-weatherized gas furnaces starts December 2028; as of late 2026 it stands despite a delay petition and a court case sent back for review in June 2026.',
    'Size the furnace from a heat loss calculation, and compare furnaces by output, not input.',
  ],
  '/heating-cooling/heat-pumps/air-source-heat-pump': [
    'An air-source heat pump moves heat between outdoor air and the house, giving both heating and cooling.',
    'For cold climates, compare capacity and COP at 5°F from the manufacturer or AHRI data, not just SEER2 and HSPF2.',
    'The balance point decides how much backup heat you need; size in cold climates with the heating load in mind.',
    'Compare running costs per million BTU: $/kWh × 293.1 ÷ COP for the heat pump vs $/therm × 10 ÷ AFUE for gas.',
    'Refrigerant work requires EPA Section 608 certification; new systems use A2L refrigerants such as R-454B or R-32.',
  ],
  '/indoor-air-quality/air-purifiers/ozone-generators': [
    'Ozone generators are not effective air cleaners for occupied homes, and ozone irritates the lungs.',
    'Never run an ozone machine with people or pets present; ventilate thoroughly before re-entry.',
    'Some ionizers and electrostatic cleaners produce ozone as a byproduct; look for CARB certification (0.050 ppm or less).',
    'Ozone does not fix mold or remove its source; drying and cleaning do.',
    'Use HEPA filtration, activated carbon and ventilation instead.',
  ],
};
