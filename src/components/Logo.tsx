/** The arch: every building on campus, and the way in. */
export function Mark({ size = 28, inverted = false }: { size?: number; inverted?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden focusable="false">
      <rect width="64" height="64" rx="16" fill={inverted ? '#ffffff' : 'var(--accent)'} />
      <path
        d="M18 44V29a14 14 0 0 1 28 0v15h-8V29a6 6 0 0 0-12 0v15Z M15 48h34a2 2 0 0 1 0 4H15a2 2 0 0 1 0-4Z"
        fill={inverted ? '#0e5a43' : 'var(--on-accent)'}
      />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.625rem', whiteSpace: 'nowrap' }}>
      <Mark size={30} />
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.125rem, 5.6vw, 1.375rem)', fontWeight: 520, letterSpacing: '-0.01em', lineHeight: 1 }}>
        Loumoo <span style={{ fontWeight: 360, color: 'var(--ink-2)' }}>University</span>
      </span>
    </span>
  );
}
