'use client';

import { useEffect, useRef } from 'react';

declare global { interface Window { adsbygoogle?: unknown[] } }

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * One responsive AdSense unit. Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT is set,
 * so the site works fully without ads. Space is reserved by CSS to avoid layout shift.
 * Placement rules (enforced by where this component is used): never inside calculators,
 * tables, navigation or step lists; always labeled; never adjacent to buttons.
 */
export function AdSlot({ slot, variant = 'inline' }: { slot?: string; variant?: 'inline' | 'sidebar' }) {
  const ref = useRef<HTMLModElement>(null);
  useEffect(() => {
    if (!CLIENT || !ref.current || ref.current.dataset.loaded) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      ref.current.dataset.loaded = '1';
    } catch { /* ad blockers or not yet approved: fail silently */ }
  }, []);
  if (!CLIENT) return null;
  return (
    <aside className={variant === 'sidebar' ? 'ad ad-sidebar' : 'ad'} aria-label="Advertisement">
      <div style={{ width: '100%' }}>
        <span className="ad-label">Advertisement</span>
        <ins ref={ref} className="adsbygoogle" style={{ display: 'block' }} data-ad-client={CLIENT} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
      </div>
    </aside>
  );
}
