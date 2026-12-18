import { useId } from 'react';
import { Layers, UserCheck } from 'lucide-react';

const satellites = [
  { x: 28, y: 74, label: 'WEB APP' },
  { x: 12, y: 242, label: 'EMAIL' },
  { x: 54, y: 414, label: 'API' },
  { x: 372, y: 74, label: 'SLACK' },
  { x: 392, y: 242, label: 'ERP' },
];

/**
 * The hero's generative "agent core": an orbital system connecting one
 * reasoning agent to the business systems it works inside.
 */
export function AgentCore() {
  const raw = useId().replace(/:/g, '');
  const id = `ac-${raw}`;

  return (
    <div className="core" aria-hidden="true">
      <div className="core-glow" />
      <svg className="core-svg" viewBox="0 0 520 520" role="img" aria-label="A central Nivex delivery core connected to your web app, APIs, email, Slack and ERP systems">
        <defs>
          <radialGradient id={`${id}-halo`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.38" />
            <stop offset="55%" stopColor="var(--violet)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--violet)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-core`} cx="36%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#C7B4FF" />
            <stop offset="42%" stopColor="#8059E3" />
            <stop offset="100%" stopColor="#34109C" />
          </radialGradient>
          <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C6E85C" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#8059E3" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8059E3" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        <circle cx="260" cy="260" r="248" fill={`url(#${id}-halo)`} />

        <g className="orbit orbit--slow">
          <circle cx="260" cy="260" r="216" fill="none" stroke="var(--line-2)" strokeWidth="1" strokeDasharray="2 9" />
        </g>
        <circle cx="260" cy="260" r="170" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="1.3" />
        <g className="orbit orbit--rev">
          <circle cx="260" cy="260" r="170" fill="none" stroke="var(--accent-2)" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="1 15" />
        </g>
        <circle cx="260" cy="260" r="132" fill="none" stroke="var(--line)" strokeWidth="1" />

        <g className="orbit orbit--slower">
          <circle cx="260" cy="44" r="5" fill="var(--lime)" />
          <circle cx="476" cy="260" r="3.5" fill="var(--violet-bright)" />
          <circle cx="260" cy="476" r="3" fill="var(--lime)" fillOpacity="0.7" />
          <circle cx="44" cy="260" r="2.5" fill="var(--violet-bright)" fillOpacity="0.7" />
        </g>

        {satellites.map((n) => (
          <line
            key={`l-${n.label}`}
            x1="260"
            y1="260"
            x2={n.x + 50}
            y2={n.y + 18}
            stroke="var(--violet)"
            strokeOpacity="0.5"
            strokeWidth="1"
            strokeDasharray="3 7"
            className="dash-flow"
          />
        ))}

        {satellites.map((n, i) => (
          <g key={n.label}>
            <rect x={n.x} y={n.y} width="100" height="36" rx="18" fill="var(--surface)" stroke="var(--line-2)" />
            <circle cx={n.x + 18} cy={n.y + 18} r="3" fill="var(--lime)" className="pulse-soft" style={{ animationDelay: `${i * 0.45}s` }} />
            <text
              x={n.x + 31}
              y={n.y + 22}
              fontFamily="var(--font-mono)"
              fontSize="10"
              letterSpacing=".09em"
              fill="var(--ink-2)"
            >
              {n.label}
            </text>
          </g>
        ))}

        <circle cx="260" cy="260" r="98" fill="none" stroke="var(--line-2)" strokeWidth="1" strokeDasharray="4 8" className="orbit orbit--rev-svg" />
        <circle cx="260" cy="260" r="86" fill="var(--surface)" stroke="var(--line-2)" strokeWidth="1" />
        <circle cx="260" cy="260" r="70" fill={`url(#${id}-core)`} />
        <circle cx="260" cy="260" r="70" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1" />
        <path
          d="M245 274V247l30 31.5V247"
          fill="none"
          stroke="#fff"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="281" cy="241" r="6" fill="#C6E85C" />
        <circle cx="260" cy="190" r="3.5" fill="var(--lime)" className="pulse-soft" />
      </svg>

      <span className="core-status">
        <i />
        System operational
      </span>
      <span className="core-chip core-chip--a">
        <Layers size={14} />
        Product + AI + Cloud
      </span>
      <span className="core-chip core-chip--b">
        <UserCheck size={14} />
        One accountable team
      </span>
      <span className="core-caption">
        <b>Nivex Delivery Core</b>
        <span>Design → Build → Automate</span>
      </span>
    </div>
  );
}
