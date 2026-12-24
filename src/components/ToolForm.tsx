'use client';

import { useMemo, useState } from 'react';
import { calcBySlug, defaults, isRuleHelp, resultLines, validate, visibleInputs, type Values } from '@/lib/calc/catalog';
import { buildPdf, type PdfLine } from '@/lib/pdf';

/**
 * Generic calculator UI. Takes only the slug so the compute functions stay in one module.
 * Results update as you type; fields are checked one by one; results can be copied, printed or saved as a PDF.
 * Nothing typed here is stored or sent anywhere.
 */
export function ToolForm({ slug }: { slug: string }) {
  const tool = calcBySlug(slug)!;
  const [v, setV] = useState<Values>(() => defaults(tool));
  const [status, setStatus] = useState('');
  const visible = visibleInputs(tool, v);
  const errors = useMemo(() => validate(tool, v), [tool, v]);
  const hasErrors = Object.keys(errors).length > 0;
  const result = useMemo(() => tool.compute(v), [tool, v]);
  const ok = !hasErrors && !('error' in result);
  const lines = resultLines(tool, v, result);

  const when = () => new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const plain = () => [tool.h1, '', 'Inputs', ...lines.inputs.map((x) => `- ${x}`), '', 'Results', ...lines.results.map((x) => `- ${x}`), '',
    `Formula: ${tool.formula.join('; ')}`, `Calculated ${when()} at ${location.origin}/tools/${tool.slug}`].join('\n');

  async function copy() {
    const text = plain();
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Results copied to the clipboard.');
    } catch {
      // Some browsers and embedded views block the async clipboard; fall back to a hidden text area.
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      const done = document.execCommand('copy');
      ta.remove();
      setStatus(done ? 'Results copied to the clipboard.' : 'Copy is blocked in this browser. Select the results and copy them by hand.');
    }
  }

  function pdf() {
    const doc: PdfLine[] = [
      { text: tool.h1, size: 16, bold: true },
      { text: `ClimateFlowSystems · ${location.origin}/tools/${tool.slug}`, size: 9 },
      { text: `Calculated ${when()}`, size: 9 },
      { text: 'Inputs', size: 12, bold: true, gap: 10 },
      ...lines.inputs.map((x) => ({ text: `• ${x}` })),
      { text: 'Results', size: 12, bold: true, gap: 10 },
      ...lines.results.map((x, i) => ({ text: `• ${x}`, bold: i === 0 })),
      { text: 'Formula', size: 12, bold: true, gap: 10 },
      ...tool.formula.map((x) => ({ text: x })),
      { text: 'This is an engineering estimate based on the assumptions listed on the calculator page. Confirm equipment selection, code compliance and safety-related work with a licensed professional.', size: 8.5, gap: 14 },
    ];
    const url = URL.createObjectURL(new Blob([buildPdf(doc, tool.h1) as BlobPart], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url; a.download = `${tool.slug}-results.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setStatus('PDF saved to your downloads.');
  }

  function reset() {
    setV(defaults(tool));
    setStatus('Inputs reset to the starting values.');
  }

  const set = (id: string, val: number | string | boolean) => { setV((old) => ({ ...old, [id]: val })); setStatus(''); };

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()} aria-label={`${tool.h1} inputs`} noValidate>
      <div className="calc-fields">
        {visible.map((i) => {
          const id = `in-${i.id}`;
          const err = errors[i.id];
          const helpId = `${id}-help`, errId = `${id}-err`;
          const showHelp = Boolean(i.help) && !isRuleHelp(i.help);
          const described = [showHelp ? helpId : '', err ? errId : ''].filter(Boolean).join(' ') || undefined;
          if (i.kind === 'select') return (
            <label key={i.id} className="field" htmlFor={id}>{i.label}
              <select id={id} value={String(v[i.id])} onChange={(e) => set(i.id, e.target.value)} aria-describedby={showHelp ? helpId : undefined}>
                {i.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              {showHelp ? <span className="help" id={helpId}>{i.help}</span> : null}
            </label>
          );
          if (i.kind === 'checkbox') return (
            <label key={i.id} className="field check" htmlFor={id}>
              <input id={id} type="checkbox" checked={Boolean(v[i.id])} onChange={(e) => set(i.id, e.target.checked)} />{i.label}
            </label>
          );
          return (
            <label key={i.id} className={`field${err ? ' invalid' : ''}`} htmlFor={id}>{i.label}
              <span className="unit-input">
                <input id={id} type="number" inputMode="decimal" step={i.step ?? 'any'} min={i.min} max={i.max} aria-invalid={err ? true : undefined} aria-describedby={described}
                  value={Number.isFinite(v[i.id] as number) ? String(v[i.id]) : ''} onChange={(e) => set(i.id, e.target.value === '' ? NaN : Number(e.target.value))} />
                {i.unit ? <span>{i.unit}</span> : null}
              </span>
              {showHelp ? <span className="help" id={helpId}>{i.help}</span> : null}
              {err ? <span className="field-err" id={errId}>{err}</span> : null}
            </label>
          );
        })}
      </div>
      <output className="calc-out" htmlFor={visible.map((i) => `in-${i.id}`).join(' ')} aria-live="polite" style={{ display: 'block' }}>
        {hasErrors ? (
          <p style={{ margin: 0 }}>Check the highlighted {Object.keys(errors).length === 1 ? 'field' : 'fields'} to see a result.</p>
        ) : 'error' in result ? (
          <p style={{ margin: 0 }}>{result.error}</p>
        ) : (
          <>
            <div className="label">{result.primary.label}</div>
            <div className="value">{result.primary.value}{result.primary.unit ? <small>{result.primary.unit}</small> : null}</div>
            {result.rows && <dl>{result.rows.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>}
            {result.note && <p className="note">{result.note}</p>}
            <p className="calc-inputs-used"><span>Inputs used:</span> {lines.inputs.join(' · ')}</p>
          </>
        )}
      </output>
      <div className="calc-actions">
        <button type="button" className="calc-btn" onClick={reset}>Reset</button>
        <button type="button" className="calc-btn" onClick={copy} disabled={!ok}>Copy results</button>
        <button type="button" className="calc-btn" onClick={() => window.print()} disabled={!ok}>Print</button>
        <button type="button" className="calc-btn" onClick={pdf} disabled={!ok}>Download PDF</button>
        <span className="calc-status" role="status">{status}</span>
      </div>
    </form>
  );
}
