/**
 * The owner's page standards (Dec 24, 2026), as checks that can run without a browser.
 * Used by scripts/score-pages.ts (scorecard) and src/lib/standards.test.ts (build gate).
 * Word ranges are editorial guidance: a page below the floor is flagged, a page above the ceiling is only noted.
 */
import type { Article, Block } from '@/content/types';
import { blockWords, wordCount, toolWordCount } from './wordcount';

export type ContentType = 'Simple Calculator' | 'Advanced Calculator' | 'Educational Guide' | 'Comparison Guide' | 'Comprehensive Guide';
export const WORD_RANGE: Record<ContentType, [number, number]> = {
  'Simple Calculator': [800, 1200],
  'Advanced Calculator': [1200, 2000],
  'Educational Guide': [1500, 2500],
  'Comparison Guide': [2000, 3000],
  'Comprehensive Guide': [2500, 4000],
};

/** Inventory format to the owner's content type. HVAC sites have no salary, state or financial-calculator pages. */
export function contentTypeFor(format: string, words?: number): ContentType {
  if (format === 'Comparison') return 'Comparison Guide';
  if (format === 'Calculator') return 'Advanced Calculator';
  // Long engineering guides are written as comprehensive references; shorter ones are judged as educational guides.
  if (format === 'Engineering Guide' && (words ?? 0) >= 2500) return 'Comprehensive Guide';
  return 'Educational Guide';
}

/** Bodies the owner named as authoritative for this site: government agencies, standards bodies and code councils. */
export const AUTHORITY = /\b(US DOE|U\.S\. Department of Energy|Department of Energy|DOE\b|Energy Saver|EPA|ENERGY STAR|ASHRAE|AHRI|ACCA|ICC|International (Residential|Mechanical|Energy Conservation|Building|Fuel Gas|Plumbing) Code|IRC|IMC|IECC|NFPA|UL \d|OSHA|CDC|NIOSH|NIST|ASTM|AHAM|NREL|Lawrence Berkeley|LBNL|Oak Ridge|ORNL|Building America|NEEP|CPSC|Census|EIA|Energy Information Administration|HUD|SMACNA|ANSI|ISO \d|CSA|IAPMO|UMC|Uniform Mechanical Code|FTC|ASME|AMCA|HVI|CEC|California Energy Commission|Title 24|IEA|NOAA|NWS|WHO|National Weather Service|Federal Register|CFR|ARI|BPI|RESNET|IAQA|ACGIH|FEMA|USDA|NFRC|Florida Solar Energy Center|Pacific Northwest National|PNNL|Building Science Corporation|NASA|University|Geological Survey|USGS|National Electrical Code|NEC|ASPE|Plastics Pipe Institute|DIN \d|ADA Standards|Incropera|Colebrook|Moody|OpenStax|IRS|DEQ|City of|NYSERDA|NY Clean Heat|ASCE|AWWA|Copper Development Association|ASSE|IPC)\b/;

export const isAuthority = (ref: string) => AUTHORITY.test(ref);

export type Issue = { check: string; detail: string; severity: 'fail' | 'warn' };

const lower = (s: string) => s.toLowerCase();
const headingTexts = (blocks: Block[]) => blocks.filter((b) => b.type === 'h2' || b.type === 'h3').map((b) => lower((b as { text: string }).text));
const has = (blocks: Block[], re: RegExp) => headingTexts(blocks).some((t) => re.test(t));

/** Visual elements: diagrams, process flows, bar charts and data tables (the hero photo is counted separately). */
export const visualCount = (blocks: Block[]) => blocks.filter((b) => ['figure', 'process', 'bars', 'table'].includes(b.type)).length;

/** H3 must sit under an H2 (no skipped levels inside the content). */
export function headingOrderOk(blocks: Block[]) {
  let seenH2 = false;
  for (const b of blocks) {
    if (b.type === 'h2') seenH2 = true;
    if (b.type === 'h3' && !seenH2) return false;
  }
  return true;
}

/** Dates may not be in the future (a day of slack for time zones). */
export const TODAY = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
const MISTAKES = /mistake|avoid|pitfall|caution|safety|warning|myth|error|wrong|don[’']t|problem|misconception|signs|troubleshoot|consideration|before you|checklist|tips|what to look for|watch out|risk|hazard|when not/;
const LIMITS = /limit|assumption|caveat|exception|accuracy|uncertain|when .* (works|applies)|not cover|beyond|validity|range/;

export function checkArticle(a: Article, opts: { format: string; hasPhoto: boolean; liveRelated: number; reviewed?: string }) {
  const issues: Issue[] = [];
  const words = wordCount(a);
  const type = contentTypeFor(opts.format, words);
  const [lo, hi] = WORD_RANGE[type];
  // The owner's word counts are editorial guidance: a complete page up to 10% under the floor is noted, not padded.
  if (words < lo * 0.9) issues.push({ check: 'length', detail: `${words} words, below ${lo} for ${type}`, severity: 'fail' });
  else if (words < lo) issues.push({ check: 'length', detail: `${words} words, a little under ${lo} for ${type}`, severity: 'warn' });
  else if (words > hi * 1.25) issues.push({ check: 'length', detail: `${words} words, well above ${hi} for ${type}`, severity: 'warn' });
  const h2 = a.blocks.filter((b) => b.type === 'h2').length;
  if (h2 < 4) issues.push({ check: 'structure', detail: `only ${h2} H2 sections`, severity: 'fail' });
  if (!headingOrderOk(a.blocks)) issues.push({ check: 'headings', detail: 'H3 before the first H2', severity: 'fail' });
  if (a.faqs.length < 5) issues.push({ check: 'faqs', detail: `${a.faqs.length} FAQs (5–10 wanted)`, severity: 'fail' });
  if (a.faqs.length > 10) issues.push({ check: 'faqs', detail: `${a.faqs.length} FAQs (5–10 wanted)`, severity: 'warn' });
  if (a.references.length < 2) issues.push({ check: 'sources', detail: `${a.references.length} references`, severity: 'fail' });
  if (!a.references.some(isAuthority)) issues.push({ check: 'sources', detail: 'no government, code or standards-body reference', severity: 'fail' });
  const visuals = visualCount(a.blocks) + (opts.hasPhoto ? 1 : 0);
  if (visuals < 2) issues.push({ check: 'visuals', detail: `${visuals} visuals (2–4 wanted)`, severity: 'fail' });
  if (!opts.hasPhoto) issues.push({ check: 'visuals', detail: 'no hero photo', severity: 'fail' });
  if (opts.format === 'Comparison' && !a.blocks.some((b) => b.type === 'table')) issues.push({ check: 'tables', detail: 'comparison page without a comparison table', severity: 'fail' });
  const warnings = a.blocks.some((b) => b.type === 'callout' && (b.tone === 'safety' || b.tone === 'key'));
  if (!warnings && !has(a.blocks, MISTAKES)) issues.push({ check: 'mistakes', detail: 'no common-mistakes, safety or considerations section', severity: 'warn' });
  // "Calculation limitations" applies to pages that teach a calculation (they carry a formula block).
  if (a.blocks.some((b) => b.type === 'formula') && !has(a.blocks, LIMITS) && !a.blocks.some((b) => b.type === 'formula' && b.where)) issues.push({ check: 'limitations', detail: 'formula without a variable legend or a limits section', severity: 'warn' });
  if (a.seoTitle.length > 65) issues.push({ check: 'seo', detail: `title ${a.seoTitle.length} chars`, severity: 'fail' });
  if (a.description.length < 70 || a.description.length > 165) issues.push({ check: 'seo', detail: `description ${a.description.length} chars`, severity: 'fail' });
  if (opts.liveRelated < 3) issues.push({ check: 'links', detail: `${opts.liveRelated} live related links (3+ wanted)`, severity: 'fail' });
  const reviewed = opts.reviewed ?? a.modified;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(reviewed) || reviewed > TODAY) issues.push({ check: 'date', detail: `bad reviewed date ${reviewed}`, severity: 'fail' });
  if (/\[[A-Z ]{3,}\]|lorem ipsum|TODO|TBD/.test(JSON.stringify(a))) issues.push({ check: 'quality', detail: 'unfinished text marker', severity: 'fail' });
  return { type, words, visuals, h2, issues };
}

export type ToolLike = {
  slug: string; h1: string; title: string; description: string; formula: string[]; explanation: string; example: string;
  assumptions: string[]; references: string[]; related: { href: string }[]; guide?: Block[]; keyPoints?: string[]; faqs?: { q: string; a: string }[];
  where?: string; examples?: { title: string; scenario: string }[]; steps?: string[]; handSteps?: string[]; reviewed?: string; limitations?: string[];
};

export function checkTool(t: ToolLike, opts: { hasPhoto: boolean; liveRelated: number; inputCount: number }) {
  const issues: Issue[] = [];
  const words = toolWordCount(t);
  const type: ContentType = opts.inputCount >= 4 || (t.guide ?? []).length > 10 ? 'Advanced Calculator' : 'Simple Calculator';
  const [lo, hi] = WORD_RANGE[type];
  if (words < lo) issues.push({ check: 'length', detail: `${words} words, below ${lo} for ${type}`, severity: 'fail' });
  else if (words > hi * 1.5) issues.push({ check: 'length', detail: `${words} words, well above ${hi} for ${type}`, severity: 'warn' });
  if (!t.formula.length) issues.push({ check: 'formula', detail: 'no formula', severity: 'fail' });
  if (!t.where) issues.push({ check: 'formula', detail: 'variables not explained', severity: 'fail' });
  const ex = t.examples?.length ?? 0;
  if (ex < 3 || ex > 5) issues.push({ check: 'examples', detail: `${ex} computed worked examples (3–5 wanted)`, severity: 'fail' });
  if (!t.steps || t.steps.length < 3) issues.push({ check: 'instructions', detail: 'no step-by-step usage instructions', severity: 'fail' });
  if (!t.handSteps || t.handSteps.length < 3) issues.push({ check: 'instructions', detail: 'no step-by-step hand calculation', severity: 'fail' });
  if (t.assumptions.length + (t.limitations?.length ?? 0) < 3) issues.push({ check: 'assumptions', detail: `${t.assumptions.length} assumptions and limits`, severity: 'fail' });
  if (!t.limitations?.length) issues.push({ check: 'limitations', detail: 'no rounding and limitations note', severity: 'fail' });
  const faqs = t.faqs?.length ?? 0;
  if (faqs < 5) issues.push({ check: 'faqs', detail: `${faqs} FAQs (5–10 wanted)`, severity: 'fail' });
  if (faqs > 10) issues.push({ check: 'faqs', detail: `${faqs} FAQs (5–10 wanted)`, severity: 'warn' });
  if (!t.references.some(isAuthority)) issues.push({ check: 'sources', detail: 'no government, code or standards-body reference', severity: 'fail' });
  if (t.references.length < 2) issues.push({ check: 'sources', detail: `${t.references.length} references`, severity: 'fail' });
  if (!opts.hasPhoto) issues.push({ check: 'visuals', detail: 'no photo', severity: 'warn' });
  if (visualCount(t.guide ?? []) < 1) issues.push({ check: 'visuals', detail: 'no diagram or table', severity: 'fail' });
  if (t.title.length > 65) issues.push({ check: 'seo', detail: `title ${t.title.length} chars`, severity: 'fail' });
  if (t.description.length < 70 || t.description.length > 165) issues.push({ check: 'seo', detail: `description ${t.description.length} chars`, severity: 'fail' });
  if (opts.liveRelated < 3) issues.push({ check: 'links', detail: `${opts.liveRelated} live related links (3+ wanted)`, severity: 'fail' });
  if (!t.reviewed || t.reviewed > TODAY) issues.push({ check: 'date', detail: 'no last-reviewed date', severity: 'fail' });
  if (t.guide && !headingOrderOk(t.guide)) issues.push({ check: 'headings', detail: 'H3 before the first H2', severity: 'fail' });
  return { type, words, issues };
}

export { blockWords };
