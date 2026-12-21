import type { Block } from './types';
import { TG1 } from './tg1';

export type ToolGuide = { keyPoints: string[]; guide: Block[]; faqs: { q: string; a: string }[]; references: string[] };

/** Long-form guides placed under calculators, written to the full article standard. */
export const TOOL_GUIDES: Record<string, ToolGuide> = { ...TG1 };
