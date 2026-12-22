import type { ReactNode } from 'react';

/**
 * Typesets plain-text engineering notation: `h_fg` becomes h with subscript fg, `x^0.5` and `x^(n+1)`
 * become superscripts. Content files stay plain text; only the rendering changes.
 */
export function MathText({ t }: { t: string }) {
  const out: ReactNode[] = [];
  const re = /(?<=[A-Za-zΔρμνηθλσωτφαβγδεΣ\])])_\{([^}]+)\}|(?<=[A-Za-zΔρμνηθλσωτφαβγδεΣ\])])_([A-Za-z0-9]+)|\^\(([^)]+)\)|\^(−?-?[0-9.]+)/g;
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(t))) {
    if (m.index > last) out.push(t.slice(last, m.index));
    if (m[1] || m[2]) out.push(<sub key={k++}>{m[1] ?? m[2]}</sub>);
    else out.push(<sup key={k++}>{m[3] ?? m[4]}</sup>);
    last = m.index + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return <>{out}</>;
}

/** Equation panel: each line typeset, with the variable legend set apart underneath. */
export function Formula({ lines, where }: { lines: string[]; where?: string }) {
  return (
    <div className="formula" role="group" aria-label="Formula">
      <div className="eq">{lines.map((l, i) => <span className="eq-line" key={i}><MathText t={l} /></span>)}</div>
      {where && <p className="eq-where"><MathText t={where} /></p>}
    </div>
  );
}

/** Table and chart captions say where the numbers came from; a short tag makes that visible at a glance. */
export function SourceTag({ text }: { text: string }) {
  const kind = /^(computed|calculated)\b/i.test(text) ? 'computed' : /^(published|source|data from|values from|standard property)/i.test(text) ? 'published' : null;
  if (!kind) return null;
  return <span className={`src-tag ${kind}`}>{kind === 'computed' ? 'Computed' : 'Published data'}</span>;
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>{f.q}</summary>
          <p className="faq-a">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function RefList({ refs, id = 'references' }: { refs: string[]; id?: string }) {
  if (!refs.length) return null;
  return (
    <section className="refs" aria-labelledby={id}>
      <h2 id={id}>References</h2>
      <ol>{refs.map((r) => <li key={r}>{r}</li>)}</ol>
    </section>
  );
}
