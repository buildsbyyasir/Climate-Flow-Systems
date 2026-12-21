/**
 * Short link label from a page title: drops the subtitle after a colon and a trailing
 * parenthetical, but keeps a parenthetical in the middle ("Evaporative (Swamp) Coolers").
 */
export function navLabel(title: string): string {
  const head = title.split(':')[0].trim();
  const short = head.replace(/\s*\([^)]*\)\s*$/, '').trim();
  return (short || head).replace(/\?$/, '');
}
