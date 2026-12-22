export type DiagramName = 'tesp-ports' | 'erv-hrv' | 'humidity-band' | 'refrigeration-cycle' | 'crawlspace' | 'ph-chart';

export type Block =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  /** Highlighted box with a coloured headline strip. 'key' = an important point the reader must not miss. */
  | { type: 'callout'; tone: 'safety' | 'note' | 'pro' | 'key'; title: string; text: string }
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
  /** 3–6 short, factual takeaways shown in a coloured box at the top of the guide. */
  keyPoints?: string[];
  blocks: Block[];
  faqs: { q: string; a: string }[];
  references: string[];
  related: { href: string; label: string }[];
  comments?: boolean;
};
