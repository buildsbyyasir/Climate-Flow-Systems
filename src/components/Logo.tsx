export function LogoMark({ light = false, size = 44 }: { light?: boolean; size?: number }) {
  const [a, b, c] = light ? ['#4FB3A4', '#8FD0C5', '#FFFFFF'] : ['#1B6B5F', '#2E8B7E', '#0E2A47'];
  return (
    <svg width={size} height={(size * 30) / 44} viewBox="0 0 44 30" fill="none" aria-hidden="true">
      <path d="M2 8c6-6 12 6 18 0s12-6 22 0" stroke={a} strokeWidth="3" strokeLinecap="round" />
      <path d="M2 16c6-6 12 6 18 0s12-6 22 0" stroke={b} strokeWidth="3" strokeLinecap="round" />
      <path d="M2 24c6-6 12 6 18 0s12-6 14 0" stroke={c} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
