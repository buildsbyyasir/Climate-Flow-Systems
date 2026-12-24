/** ClimateFlowSystems wind-gust mark, redrawn from the supplied brand reference. */
export function LogoMark({ light = false, size = 44, uid = '' }: { light?: boolean; size?: number; uid?: string }) {
  const id = `${light ? 'cfs-g-light' : 'cfs-g'}${uid}`;
  return (
    <svg width={size} height={(size * 32) / 48} viewBox="0 0 48 32" fill="none" aria-hidden="true">
      {!light && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="48" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#5BB8AA" />
            <stop offset="1" stopColor="#1B6B5F" />
          </linearGradient>
        </defs>
      )}
      <g stroke={light ? '#FFFFFF' : `url(#${id})`} strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M5 11h19a4 4 0 1 0-4-4" />
        <path d="M2 17h36a4.5 4.5 0 1 0-4.5-4.5" />
        <path d="M7 23h18a4 4 0 1 1-4 4" />
      </g>
    </svg>
  );
}
