import { useId } from 'react';

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand ${compact ? 'brand--compact' : ''}`.trim()}>
      <img
        className="brand-logo"
        src="/nivex-labs-logo.svg"
        alt="Nivex Labs"
        width="163"
        height="45"
        decoding="async"
      />
    </span>
  );
}

/** Decorative orbital rings used across scenes. */
export function OrbitRings({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`og-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.35" />
          <stop offset="60%" stopColor="var(--violet)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--violet)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill={`url(#og-${id})`} />
      <circle cx="200" cy="200" r="190" fill="none" stroke="var(--line-2)" strokeWidth="1" />
      <circle
        cx="200"
        cy="200"
        r="150"
        fill="none"
        stroke="var(--accent-2)"
        strokeOpacity="0.5"
        strokeWidth="1"
        strokeDasharray="2 9"
        className="spin-slow"
      />
      <circle cx="200" cy="200" r="112" fill="none" stroke="var(--line-2)" strokeWidth="1" />
      <circle
        cx="200"
        cy="200"
        r="74"
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="3 7"
        className="spin-rev"
      />
    </svg>
  );
}
