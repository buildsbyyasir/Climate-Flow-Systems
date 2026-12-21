import type { Article } from './types';
import { RES1 } from './res1';

/** Engineering Library pages written to the full article standard. They render at /resources/<slug> and replace any short RESOURCES entry with the same URL. */
export const RESOURCE_ARTICLES: Record<string, Article> = { ...RES1 };
