import type { Block } from './types';
import { TG1 } from './tg1';
import { TG2 } from './tg2';
import { TG3 } from './tg3';
import { TG4 } from './tg4';
import { TG5 } from './tg5';
import { TG6 } from './tg6';

export type ToolGuide = { keyPoints: string[]; guide: Block[]; faqs: { q: string; a: string }[]; references: string[] };

/** Long-form guides placed under calculators, written to the full article standard. */
export const TOOL_GUIDES: Record<string, ToolGuide> = { ...TG1, ...TG2, ...TG3, ...TG4, ...TG5, ...TG6 };
