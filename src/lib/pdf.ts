/**
 * Minimal text-only PDF writer for calculator results (no library, no server, nothing leaves the browser).
 * Letter-size pages, Helvetica, WinAnsi encoding. Characters outside WinAnsi are spelled out in ASCII.
 */

const ASCII_FOR: Record<string, string> = {
  '−': '-', '≈': '~', '≤': '<=', '≥': '>=', 'Δ': 'delta ', 'π': 'pi', 'ε': 'e', 'ν': 'nu', 'ρ': 'rho', '√': 'sqrt ', '→': '->', '⅔': '2/3',
  '₁': '1', '₂': '2', '₀': '0', '₃': '3', 'γ': 'gamma', 'Σ': 'sum ', '⁻': '-', '⁴': '4', '⁵': '5', '⁶': '6', '⁸': '8', '⁹': '9', '¹': '1', '⁰': '0',
  '\u202f': ' ', '\u00a0': ' ', '’': "'", '‘': "'", '“': '"', '”': '"', '…': '...',
};

/** WinAnsi (cp1252) bytes for the few non-ASCII characters it has that calculators use. */
const WINANSI: Record<string, number> = {
  '°': 0xb0, '²': 0xb2, '³': 0xb3, '×': 0xd7, '÷': 0xf7, '·': 0xb7, 'µ': 0xb5, '±': 0xb1, '½': 0xbd, '¼': 0xbc, '¾': 0xbe, '—': 0x97, '–': 0x96, '•': 0x95, '©': 0xa9, 'é': 0xe9,
};

/** Escape one line for a PDF literal string. */
export function pdfText(s: string): string {
  let out = '';
  for (const ch of s) {
    const sub = ASCII_FOR[ch];
    if (sub !== undefined) { out += pdfText(sub); continue; }
    const c = ch.codePointAt(0)!;
    if (ch === '(' || ch === ')' || ch === '\\') out += '\\' + ch;
    else if (c >= 32 && c < 127) out += ch;
    else if (WINANSI[ch] !== undefined) out += '\\' + WINANSI[ch].toString(8).padStart(3, '0');
    else out += '?';
  }
  return out;
}

/** Wrap text to a character budget (Helvetica averages about half the font size per character). */
export function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  for (const para of text.split('\n')) {
    let line = '';
    for (const word of para.split(/\s+/)) {
      if (!word) continue;
      if ((line + ' ' + word).trim().length > max && line) { out.push(line); line = word; } else line = (line + ' ' + word).trim();
    }
    out.push(line);
  }
  return out;
}

export type PdfLine = { text: string; size?: number; bold?: boolean; gap?: number };

/** Build a PDF from styled lines. Returns the file as bytes. */
export function buildPdf(lines: PdfLine[], title: string): Uint8Array {
  const W = 612, H = 792, M = 54;
  // Lay lines out on pages.
  const pages: string[][] = [[]];
  let y = H - M;
  for (const l of lines) {
    const size = l.size ?? 10.5;
    const lead = size * 1.4 + (l.gap ?? 0);
    for (const part of wrap(l.text, Math.floor((W - 2 * M) / (size * 0.5)))) {
      if (y - lead < M) { pages.push([]); y = H - M; }
      y -= lead;
      pages[pages.length - 1].push(`BT /${l.bold ? 'F2' : 'F1'} ${size} Tf ${M} ${y.toFixed(1)} Td (${pdfText(part)}) Tj ET`);
    }
  }
  const objs: string[] = [];
  const add = (s: string) => { objs.push(s); return objs.length; };
  const catalog = add('');
  const pagesObj = add('');
  const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids: number[] = [];
  for (const p of pages) {
    const body = p.join('\n');
    const content = add(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent ${pagesObj} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${content} 0 R >>`));
  }
  const info = add(`<< /Title (${pdfText(title)}) /Producer (ClimateFlowSystems) >>`);
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesObj} 0 R >>`;
  objs[pagesObj - 1] = `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] /Count ${kids.length} >>`;
  // Every byte here is ASCII (non-ASCII went out as octal escapes), so string length equals byte offset.
  let out = '%PDF-1.4\n';
  const offsets: number[] = [];
  objs.forEach((o, i) => { offsets.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new TextEncoder().encode(out);
}
