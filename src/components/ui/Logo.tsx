import { useId } from 'react';

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="19" fill="#6D28D9" />
      <path
        d="M13.2 27V13l13.6 14.2V13"
        fill="none"
        stroke="#F4F1EA"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30.8" cy="10.2" r="3.5" fill="#C6E85C" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand ${compact ? 'brand--compact' : ''}`}>
      <LogoMark className="brand-mark" />
      <span className="brand-text">
        <span className="brand-name">NIVEX</span>
        {!compact && <span className="brand-sub">SOFTWARE · AI · AUTOMATION</span>}
      </span>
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
