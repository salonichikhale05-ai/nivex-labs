import { Check } from 'lucide-react';
import type { CSSProperties } from 'react';

const rows = [
  { k: 'scope', v: 'discovery → roadmap' },
  { k: 'design', v: 'ux_flow + ui_system' },
  { k: 'build', v: 'web_app + api → tested' },
  { k: 'automate', v: 'invoice_flow → live' },
  { k: 'launch', v: 'deploy(aws) · monitored', done: true },
];

/** A compact example project trace — software, automation and cloud shipping together. */
export function TraceCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`trace-panel ${className}`.trim()}
      role="img"
      aria-label="Example project trace: discovery and roadmap are defined, UX flows and a UI system are designed, the web app and API are built and tested, an invoice automation goes live, and the project launches on monitored AWS infrastructure."
    >
      <div className="trace-head">
        <span className="trace-head-left">
          <i className="trace-live-dot" />
          NIVEX-01 · DELIVERY TRACE
        </span>
        <span className="trace-live">SHIPPING</span>
      </div>
      <div className="trace-rows">
        {rows.map((r, i) => (
          <div
            className="trace-row"
            key={r.k}
            style={{ '--td': `${0.55 + i * 0.32}s` } as CSSProperties}
          >
            <span className="trace-key">{r.k}</span>
            <span className="trace-val">{r.v}</span>
            {r.done ? (
              <span className="trace-ok">
                <Check size={12} strokeWidth={2.4} />
              </span>
            ) : (
              <span className="trace-step">{String(i + 1).padStart(2, '0')}</span>
            )}
          </div>
        ))}
      </div>
      <div className="trace-foot">
        <span>code · docs · cloud — yours</span>
        <span className="trace-cursor" />
      </div>
    </div>
  );
}
