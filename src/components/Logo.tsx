export function LogoMark({ light = false, size = 44 }: { light?: boolean; size?: number }) {
  const [a, b, c] = light ? ['#4FB3A4', '#8FD0C5', '#FFFFFF'] : ['#1B6B5F', '#2E8B7E', '#0E2A47'];
  return (
    <svg width={size} height={(size * 30) / 44} viewBox="0 0 44 30" fill="none" aria-hidden="true">
      <path d="M3 8.5c5.5-6 11-6 16.5 0s11 6 21.5 0" stroke={a} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M3 16c5.5-6 11-6 16.5 0s11 6 21.5 0" stroke={b} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M3 23.5c5.5-6 11-6 16.5 0s8 4.5 13.5 1.5" stroke={c} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
