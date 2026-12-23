import type { Article } from './types';
import { RES1 } from './res1';
import { RES2 } from './res2';
import { RES3 } from './res3';
import { RES4 } from './res4';
import { RES5 } from './res5';
import { RES6 } from './res6';
import { RES7 } from './res7';
import { RES8 } from './res8';
import { RES9 } from './res9';
import { RES10 } from './res10';
import { RES11 } from './res11';
import { RES12 } from './res12';
import { RES13 } from './res13';
import { RES14 } from './res14';
import { RES15 } from './res15';
import { RES16 } from './res16';
import { RES17 } from './res17';
import { RES18 } from './res18';
import { RES19 } from './res19';
import { RES20 } from './res20';
import { RES21 } from './res21';
import { RES22 } from './res22';

/** Engineering Library pages written to the full article standard. They render at /resources/<slug> and replace any short RESOURCES entry with the same URL. */
export const RESOURCE_ARTICLES: Record<string, Article> = { ...RES1, ...RES2, ...RES3, ...RES4, ...RES5, ...RES6, ...RES7, ...RES8, ...RES9, ...RES10, ...RES11, ...RES12, ...RES13, ...RES14, ...RES15, ...RES16, ...RES17, ...RES18, ...RES19, ...RES20, ...RES21, ...RES22 };
