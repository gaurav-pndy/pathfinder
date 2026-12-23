export function LogoMark({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 18 C 5 12, 12 14, 12 9 S 19 7, 19 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="5" cy="18" r="2.5" fill="currentColor" />
      <circle cx="12" cy="10" r="2" fill="currentColor" />
      <circle cx="19" cy="5" r="3" fill="var(--color-sun)" />
    </svg>
  );
}
