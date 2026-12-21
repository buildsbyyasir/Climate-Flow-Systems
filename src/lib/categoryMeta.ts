/** Display metadata for the seven top-level categories: a line icon and a one-sentence scope. */
export type IconPart =
  | { t: 'path'; d: string }
  | { t: 'circle'; cx: number; cy: number; r: number }
  | { t: 'rect'; x: number; y: number; w: number; h: number; rx?: number };

export const CATEGORY_META: Record<string, { icon: IconPart[]; blurb: string }> = {
  'indoor-air-quality': {
    blurb: 'Filtration, air cleaners, pollutants, mold and combustion-gas safety.',
    icon: [{ t: 'rect', x: 3, y: 4, w: 18, h: 16, rx: 1.5 }, { t: 'path', d: 'M7.5 4v16M12 4v16M16.5 4v16' }],
  },
  'heating-cooling': {
    blurb: 'Heat pumps, furnaces, boilers, air conditioners, mini-splits, space heaters, sizing and efficiency ratings.',
    icon: [{ t: 'path', d: 'M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z' }, { t: 'path', d: 'M12 9v7' }],
  },
  'hvac-troubleshooting': {
    blurb: 'Symptom-based diagnosis, safe checks and routine maintenance procedures.',
    icon: [{ t: 'path', d: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4Z' }],
  },
  'climate-moisture': {
    blurb: 'Relative humidity, dehumidifiers, humidifiers, condensation and below-grade moisture.',
    icon: [{ t: 'path', d: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z' }],
  },
  'hvac-equipment': {
    blurb: 'Coils, metering devices, blowers, thermostats, air handlers and components.',
    icon: [{ t: 'rect', x: 3, y: 3, w: 18, h: 18, rx: 2 }, { t: 'circle', cx: 12, cy: 12, r: 5 }, { t: 'path', d: 'M12 7v10M7 12h10' }],
  },
  'airflow-ducts': {
    blurb: 'CFM, static pressure, duct design, sizing charts and air balancing.',
    icon: [{ t: 'path', d: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7' }],
  },
  ventilation: {
    blurb: 'ERVs, HRVs, exhaust fans, attic and whole-house ventilation rates.',
    icon: [{ t: 'circle', cx: 12, cy: 12, r: 2 }, { t: 'path', d: 'M12 10c0-4 1-7 4-7 2 0 2 3-1 6M14 12c4 0 7 1 7 4 0 2-3 2-6-1M12 14c0 4-1 7-4 7-2 0-2-3 1-6M10 12c-4 0-7-1-7-4 0-2 3-2 6 1' }],
  },
};
