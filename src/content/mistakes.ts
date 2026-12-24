import type { Block } from './types';

/**
 * "Common mistakes" sections added Dec 24, 2026 to guides that had no mistakes, safety or considerations
 * section (owner's page standards, page structure). Appended after each guide's own sections.
 */
export const EXTRA_SECTIONS: Record<string, Block[]> = {
  '/indoor-air-quality/air-filters/hepa-filter': [
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes with HEPA filters' },
    { type: 'ul', items: [
      'Buying “HEPA-type” or “HEPA-like” filters as if they were true HEPA. Only a filter tested to the 99.97% at 0.3 µm standard is HEPA.',
      'Judging a purifier by its filter alone. The clean air delivery rate (CADR) for your room size decides how much air it actually cleans.',
      'Fitting a HEPA filter in a home furnace or air handler that was not designed for it. The extra resistance can cut airflow sharply; a MERV 13 filter is usually the practical upgrade.',
      'Leaving gaps around the filter. Air that bypasses the seal is not filtered at all.',
      'Running the purifier on its lowest speed only, or replacing the filter late. Both lower the clean air delivered.',
    ] },
  ],
  '/ventilation/fundamentals/why-does-hot-air-rise': [
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes and misconceptions' },
    { type: 'ul', items: [
      'Saying “heat rises.” Heat moves in every direction; it is warmer, less dense air that rises because cooler, denser air pushes it up.',
      'Closing upstairs supply registers to “send heat upstairs.” It raises duct pressure and usually makes the system less even, not more.',
      'Ignoring the attic floor. Warm air rising through gaps around lights, hatches and pipes drives the stack effect that pulls cold air in at the bottom of the house.',
      'Running ceiling fans the same way all year. In winter, a slow updraft setting mixes warm air down without creating a cooling breeze.',
    ] },
  ],
  '/hvac-equipment/coils-refrigerant/hfc-refrigerants': [
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes with HFC refrigerants' },
    { type: 'ul', items: [
      'Topping off a blend such as R-410A or R-407C with vapor. Zeotropic blends must be charged as liquid so the mixture stays in the right proportions.',
      'Mixing refrigerants or adding a different refrigerant to “top up” a system. Use only the refrigerant on the nameplate unless the manufacturer approves a retrofit.',
      'Venting refrigerant. Releasing HFCs during service is prohibited under EPA Section 608, and handling them requires certification.',
      'Assuming a newer refrigerant is a drop-in replacement. Pressures, oils and components differ, so equipment must be designed or approved for it.',
    ] },
  ],
  '/hvac-equipment/coils-refrigerant/ozone-layer-depletion': [
    { type: 'h2', id: 'common-mistakes', text: 'Common misconceptions' },
    { type: 'ul', items: [
      'Treating ozone depletion and climate change as the same problem. CFCs and HCFCs destroy stratospheric ozone; HFCs do not, but many have a high global warming potential.',
      'Thinking the ozone problem is solved, so old refrigerant no longer matters. Equipment still in service can hold ozone-depleting refrigerant that must be recovered, not vented.',
      'Confusing the protective ozone layer high in the atmosphere with ground-level ozone, which is a lung irritant and an outdoor air pollutant.',
    ] },
  ],
  '/hvac-equipment/refrigeration/adiabatic-cooling': [
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes with adiabatic cooling' },
    { type: 'ul', items: [
      'Expecting the same effect in humid weather. Evaporation cools only as far as the wet-bulb temperature allows, so the benefit shrinks as humidity rises.',
      'Skipping water treatment. Scale, biological growth and Legionella risk need a maintenance and water-management plan.',
      'Overlooking water use and wetted-media replacement when comparing running costs with dry coolers or refrigeration.',
      'Treating it as a substitute for refrigeration where a space needs dehumidification. Adiabatic cooling adds moisture to the air it cools directly.',
    ] },
  ],
  '/hvac-equipment/instruments/temperature-monitoring': [
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes when monitoring temperature' },
    { type: 'ul', items: [
      'Placing a sensor in direct sun, near a door, on an outside wall or in a supply-air stream, so it reads the spot rather than the space.',
      'Never checking calibration. Compare sensors against a reference thermometer when installed and at regular intervals.',
      'Setting alarms so tight that they trip constantly, which teaches people to ignore them.',
      'Logging too rarely to catch short excursions, or keeping no record of when a problem started and ended.',
    ] },
  ],
  '/indoor-air-quality/pollutants/pm10': [
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes and misconceptions' },
    { type: 'ul', items: [
      'Assuming PM10 means only coarse dust. PM10 includes every particle up to 10 µm, so it also contains the fine PM2.5 fraction.',
      'Judging air quality by sight or smell. Particles that matter for health are usually invisible.',
      'Using an ozone generator or ionizer to “clean” particles. Ozone is a lung irritant; filtration and source control work better.',
      'Dry sweeping or dusting, which puts settled particles back into the air. Damp wiping and a vacuum with a sealed HEPA system keep them down.',
    ] },
  ],
  '/indoor-air-quality/dust/what-is-dust-made-of': [
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes when dealing with dust' },
    { type: 'ul', items: [
      'Dusting with a dry cloth or feather duster, which moves dust into the air rather than removing it.',
      'Using a vacuum without good filtration, so fine dust passes straight through the exhaust.',
      'Ignoring humidity. Dust mites thrive when indoor relative humidity stays high, so keeping it in a moderate range helps.',
      'Leaving the HVAC filter until it is clogged, or using one so loose that air bypasses it.',
      'Forgetting door mats and shoes. Much house dust is soil tracked in from outside.',
    ] },
  ],
  '/airflow-ducts/duct-design/insulated-flex-duct': [
    { type: 'h2', id: 'common-mistakes', text: 'Common installation mistakes' },
    { type: 'ul', items: [
      'Pulling the duct only partly open, leaving the inner liner compressed and wrinkled. That raises friction and cuts airflow.',
      'Letting runs sag between supports or bending them sharply around joists, which pinches the core.',
      'Making runs much longer than needed. Extra length adds friction; cut flex to length rather than coiling the slack.',
      'Fastening only the outer jacket. The inner liner must be secured and sealed to the collar, or the duct leaks even when it looks connected.',
      'Laying flex directly on hot roof decks or crushing it under insulation and storage.',
    ] },
  ],
};
