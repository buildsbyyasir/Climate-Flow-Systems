export type DiagramName = 'tesp-ports' | 'erv-hrv' | 'humidity-band' | 'refrigeration-cycle' | 'crawlspace';

export type Block =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { type: 'callout'; tone: 'safety' | 'note' | 'pro'; title: string; text: string }
  | { type: 'formula'; lines: string[]; where?: string }
  | { type: 'figure'; diagram: DiagramName; caption: string }
  /** Process or system-flow diagram drawn from data: boxes in order with arrows between them. */
  | { type: 'process'; caption: string; steps: { label: string; sub?: string }[] }
  /** Horizontal bar diagram for real, sourced numbers only; note says where they come from. */
  | { type: 'bars'; caption: string; unit: string; items: { label: string; value: number }[]; note: string }
  | { type: 'ad' };

export type Article = {
  seoTitle: string;
  title: string;
  description: string;
  badge: string;
  published: string;
  modified: string;
  readMin: number;
  intro: string;
  blocks: Block[];
  faqs: { q: string; a: string }[];
  references: string[];
  related: { href: string; label: string }[];
  comments?: boolean;
};
