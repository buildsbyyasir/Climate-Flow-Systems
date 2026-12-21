'use client';

import { useMemo, useState } from 'react';
import { calcBySlug, defaults, type Values } from '@/lib/calc/catalog';

/** Generic calculator UI. Takes only the slug so the compute functions stay in one module. */
export function ToolForm({ slug }: { slug: string }) {
  const tool = calcBySlug(slug)!;
  const [v, setV] = useState<Values>(() => defaults(tool));
  const result = useMemo(() => tool.compute(v), [tool, v]);
  const method = v.method as string | undefined;

  // Hide inputs that belong to another method (help text "ACH method" / "Load method").
  const visible = tool.inputs.filter((i) => {
    if (!method || !i.help) return true;
    if (i.help === 'ACH method') return method === 'ach';
    if (i.help === 'Load method') return method === 'load';
    return true;
  });

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()} aria-label={`${tool.h1} inputs`}>
      <div className="calc-fields">
        {visible.map((i) => {
          const id = `in-${i.id}`;
          if (i.kind === 'select') return (
            <label key={i.id} className="field" htmlFor={id}>{i.label}
              <select id={id} value={String(v[i.id])} onChange={(e) => setV({ ...v, [i.id]: e.target.value })}>
                {i.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          );
          if (i.kind === 'checkbox') return (
            <label key={i.id} className="field check" htmlFor={id}>
              <input id={id} type="checkbox" checked={Boolean(v[i.id])} onChange={(e) => setV({ ...v, [i.id]: e.target.checked })} />{i.label}
            </label>
          );
          return (
            <label key={i.id} className="field" htmlFor={id}>{i.label}
              <span className="unit-input">
                <input id={id} type="number" inputMode="decimal" step={i.step ?? 'any'} min={i.min} value={Number.isFinite(v[i.id] as number) ? String(v[i.id]) : ''} onChange={(e) => setV({ ...v, [i.id]: e.target.value === '' ? NaN : Number(e.target.value) })} />
                {i.unit ? <span>{i.unit}</span> : null}
              </span>
              {i.help && !['ACH method', 'Load method'].includes(i.help) ? <span className="help">{i.help}</span> : null}
            </label>
          );
        })}
      </div>
      <output className="calc-out" htmlFor={visible.map((i) => `in-${i.id}`).join(' ')} aria-live="polite" style={{ display: 'block' }}>
        {'error' in result ? (
          <p style={{ margin: 0 }}>{result.error}</p>
        ) : (
          <>
            <div className="label">{result.primary.label}</div>
            <div className="value">{result.primary.value}{result.primary.unit ? <small>{result.primary.unit}</small> : null}</div>
            {result.rows && <dl>{result.rows.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>}
            {result.note && <p className="note">{result.note}</p>}
          </>
        )}
      </output>
    </form>
  );
}
