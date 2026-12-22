import Link from 'next/link';
import { summary, variant } from '@/lib/summary';

/** A guide card with thumbnail, format, title, description and read time. Used on hub pages and the home page. */
export function PageCard({ url, compact = false }: { url: string; compact?: boolean }) {
  const s = summary(url);
  if (!s) return null;
  return (
    <Link href={url} className={`card pcard${compact ? ' pcard-sm' : ''}`}>
      {s.img && <img src={variant(s.img.src, 480)} width={480} height={270} alt={s.img.alt} loading="lazy" decoding="async" />}
      <span className="pcard-body">
        <span className="pcard-fmt">{s.format}</span>
        <span className="pcard-t">{s.title}</span>
        {!compact && <span className="pcard-d">{s.description}</span>}
        <span className="pcard-m">{s.readMin ? `${s.readMin} min read` : 'Interactive calculator'}</span>
      </span>
    </Link>
  );
}
