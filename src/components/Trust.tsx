import Link from 'next/link';

/** How every page is built. Each point restates the Editorial Policy; nothing here goes beyond it. */
const POINTS = [
  { t: 'Primary sources, cited', d: 'ASHRAE, ACCA, AHRI, ENERGY STAR, DOE, EPA, building codes and manufacturer documents are named at the end of every page.', icon: 'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5ZM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M9 7h6M9 10.5h6' },
  { t: 'Numbers you can check', d: 'Tables and charts we calculate ourselves, with standard equations or property libraries, carry a Computed tag and state the method.', icon: 'M4 20h16M7 16V9M12 16V5M17 16v-5' },
  { t: 'Tested calculators', d: 'Every calculator shows its formula and limits, and its math is checked against worked examples before each release.', icon: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2' },
  { t: 'Dated and corrected', d: 'Guides show when they were last updated. Reported errors are checked against the cited sources and fixed.', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2' },
];

export function Principles({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`principles${compact ? ' compact' : ''}`}>
      {POINTS.map((p) => (
        <div key={p.t} className="principle">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p.icon} /></svg>
          <h3>{p.t}</h3>
          <p>{p.d}</p>
        </div>
      ))}
    </div>
  );
}

export function PrinciplesBand() {
  return (
    <section className="band" aria-labelledby="how-built">
      <div className="container section">
        <h2 id="how-built">How every guide is built</h2>
        <p className="lede">The same rules apply to every page, from a one-line FAQ answer to a full sizing guide. Read the full <Link href="/editorial-policy">editorial policy</Link>.</p>
        <Principles />
      </div>
    </section>
  );
}
