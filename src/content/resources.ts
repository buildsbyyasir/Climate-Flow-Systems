import { ductFrictionRate, roundDuctVelocity } from '@/lib/calc/formulas';

export type Resource = {
  seoTitle: string;
  title: string;
  description: string;
  intro: string;
  table: { caption: string; head: string[]; rows: string[][] };
  notes: string[];
  references: string[];
};

/** CFM a round duct carries at a given friction rate (bisection on the same friction fit used by the calculator). */
function cfmAtFriction(diameter: number, fr: number) {
  let lo = 1, hi = 50000;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if ((ductFrictionRate(mid, diameter) ?? 0) > fr) hi = mid; else lo = mid;
  }
  return lo;
}

const SIZES = [4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20];
const r10 = (x: number) => (Math.round(x / 5) * 5).toLocaleString('en-US');

export const RESOURCES: Record<string, Resource> = {
  '/resources/duct-size-chart': {
    seoTitle: 'Duct Size Chart: CFM by Round Duct Diameter',
    title: 'Duct Size Chart: CFM Capacity by Duct Diameter',
    description: 'Round duct CFM capacity at 0.06, 0.08 and 0.10 in. w.c. per 100 ft friction, with velocities, for 4–20 in galvanized duct. Computed, not copied.',
    intro: 'Airflow each round galvanized duct carries at three common design friction rates. Values are computed from the ASHRAE friction-chart fit used in our duct size calculator and rounded to 5 CFM.',
    table: {
      caption: 'Standard air, clean galvanized steel. Velocity shown at 0.08 in./100 ft.',
      head: ['Diameter (in)', 'CFM @ 0.06', 'CFM @ 0.08', 'CFM @ 0.10', 'Velocity @ 0.08 (ft/min)'],
      rows: SIZES.map((d) => {
        const c8 = cfmAtFriction(d, 0.08);
        return [String(d), r10(cfmAtFriction(d, 0.06)), r10(c8), r10(cfmAtFriction(d, 0.1)), r10(roundDuctVelocity(c8, d)!)];
      }),
    },
    notes: [
      'Flexible duct has higher friction than metal even when fully stretched; compressed flex can carry far less. Use the flex manufacturer’s data.',
      'Residential branch velocities are usually kept below about 700–900 ft/min for noise.',
      'Pick the friction rate from your available static pressure and total effective length (Manual D), not by habit.',
    ],
    references: ['ASHRAE Handbook — Fundamentals, Chapter 21: Duct Design', 'ACCA Manual D'],
  },
'/resources/air-filter-sizes': {
    seoTitle: 'Air Filter Size Chart: Nominal vs Actual Dimensions',
    title: 'Air Filter Size Chart: Nominal vs Actual Dimensions',
    description: 'Common HVAC and furnace filter sizes like 16x25x1, 20x25x1 and 20x25x4, why the actual size is smaller than the label, and how to measure your filter slot.',
    intro: 'Filters are sold by nominal size — a rounded label such as 20x25x1. The actual frame is usually about 1/4 to 1/2 inch smaller in length and width so it slides into the slot, and a “1 inch” filter is usually about 3/4 inch deep.',
    table: {
      caption: 'Typical actual sizes; brands differ by up to about 1/4 inch. Always check the actual size printed on your current filter’s frame.',
      head: ['Nominal size (in)', 'Typical actual size (in)', 'Common location'],
      rows: [
        ['14x20x1', '13.5 x 19.5 x 0.75', 'Return grilles, small air handlers'],
        ['16x20x1', '15.5 x 19.5 x 0.75', 'Return grilles, furnaces'],
        ['16x25x1', '15.5 x 24.5 x 0.75', 'Furnaces, return grilles'],
        ['20x20x1', '19.5 x 19.5 x 0.75', 'Return grilles'],
        ['20x25x1', '19.5 x 24.5 x 0.75', 'Furnaces, return grilles'],
        ['20x30x1', '19.5 x 29.5 x 0.75', 'Large return grilles'],
        ['16x25x2', '15.5 x 24.5 x 1.75', 'Furnace filter racks'],
        ['20x25x2', '19.5 x 24.5 x 1.75', 'Furnace filter racks'],
        ['16x25x4', '15.5 x 24.5 x 3.75', 'Media cabinets'],
        ['20x25x4', '19.5 x 24.5 x 3.75', 'Media cabinets (some brands 4.375 deep)'],
        ['20x25x5', '19.875 x 24.875 x 4.375', 'Media cabinets designed for 5 in filters'],
      ],
    },
    notes: [
      'Measure the slot or the old filter’s frame: length × width × depth, in that order on most labels.',
      'Deep media cabinets (4–5 in) often require a brand-specific filter; match the cabinet model.',
      'A deeper filter of the same MERV usually has a lower pressure drop and lasts longer than a 1 in filter.',
      'Install with the airflow arrow pointing toward the blower, away from the return.',
    ],
    references: ['Manufacturer filter dimension sheets (Filtrete, Honeywell, Aprilaire)', 'ANSI/ASHRAE Standard 52.2 for MERV ratings'],
  },
};
