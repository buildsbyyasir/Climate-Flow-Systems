/** Plural heading for a content format: "Installation & Maintenance" becomes "Installation & Maintenance Guides". */
export const formatPlural = (f: string) => (f === 'Installation & Maintenance' ? 'Installation & Maintenance Guides' : `${f}s`);
export const formatAnchor = (f: string) => `fmt-${f.replace(/\W+/g, '-').toLowerCase()}`;
export const monthYear = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
