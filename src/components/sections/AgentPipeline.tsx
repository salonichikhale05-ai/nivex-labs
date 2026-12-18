import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { agentPipeline } from '../../data/content';
import { Topline } from '../ui/primitives';
import { useMediaQuery, useReducedMotion } from '../../hooks/hooks';

const count = agentPipeline.length;
const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);
const pad = (n: number) => String(n).padStart(2, '0');

export function AgentPipeline() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery('(min-width: 901px)');
  const scrolly = desktop && !reduced;
  const rootRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  const setStep = useCallback((idx: number) => {
    if (idx === activeRef.current) return;
    activeRef.current = idx;
    setActive(idx);
  }, []);

  useEffect(() => {
    if (!scrolly) return;
    const el = rootRef.current;
    if (!el) return;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const total = Math.max(0, el.offsetHeight - window.innerHeight);
      const p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
      el.style.setProperty('--pipeline-progress', p.toFixed(4));
      setStep(Math.min(count - 1, Math.floor(p * count)));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    const init = requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(init);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      el.style.removeProperty('--pipeline-progress');
    };
  }, [scrolly, setStep]);

  const goTo = (index: number) => {
    const next = clamp(index, 0, count - 1);
    const el = rootRef.current;
    if (!scrolly || !el) return;
    const total = Math.max(0, el.offsetHeight - window.innerHeight);
    const start = el.getBoundingClientRect().top + window.scrollY;
    const p =
      next === 0 ? 0 : next === count - 1 ? 0.9999 : (next + 0.5) / count;
    window.scrollTo({ top: start + total * p, behavior: 'smooth' });
  };

  const onStepKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = clamp(i + 1, 0, count - 1);
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = clamp(i - 1, 0, count - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    if (next === null) return;
    e.preventDefault();
    goTo(next);
    requestAnimationFrame(() => stepRefs.current[next as number]?.focus());
  };

  const step = agentPipeline[active];

  return (
    <section className="pipeline-section section section--bg2" aria-labelledby="pipeline-title">
      <div
        ref={rootRef}
        className={`pipeline-shell ${scrolly ? 'is-scrolly' : 'is-static'}`}
        style={scrolly ? { height: `calc(100svh + ${(count - 1) * 54}svh)` } : undefined}
      >
        <div className="pipeline-sticky">
          <div className="wrap pipeline-wrap">
            <header className="pipeline-head">
              <Topline
                left="Agent pipeline / How a run works"
                right={`${count} stages · verified at every step`}
              />
              <div className="pipeline-head-row">
                <div className="pipeline-title-block">
                  <span className="eyebrow">The loop</span>
                  <h2 id="pipeline-title">
                    Anatomy of an <em>agent run.</em>
                  </h2>
                </div>
                <div className="pipeline-side">
                  <p>
                    Every agent we ship follows the same disciplined loop. It keeps a run legible — to
                    your team, to auditors and to the next agent that picks up the work.
                  </p>
                  <span className="pipeline-hint mono">
                    {scrolly ? 'Scroll to advance the run' : `${count} stages · one accountable loop`}
                  </span>
                </div>
              </div>
            </header>

            {scrolly ? (
              <div className="pipeline-grid">
                <div className="pipeline-rail-wrap">
                  <div className="pipeline-rail-head mono">
                    <span>Run sequence</span>
                    <span>
                      {pad(active + 1)} / {pad(count)}
                    </span>
                  </div>
                  <ol className="pipeline-rail" aria-label="Stages of an agent run">
                    {agentPipeline.map((s, i) => (
                      <li key={s.title}>
                        <button
                          ref={(el) => {
                            stepRefs.current[i] = el;
                          }}
                          type="button"
                          className={`pipe-step ${active === i ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`.trim()}
                          aria-current={active === i ? 'step' : undefined}
                          aria-controls="pipe-panel"
                          onClick={() => goTo(i)}
                          onKeyDown={(e) => onStepKey(e, i)}
                        >
                          <span className="pipe-step-no mono">{pad(i + 1)}</span>
                          <span className="pipe-step-title">{s.title}</span>
                          <span className="pipe-step-mark" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ol>
                  <div className="pipeline-rail-foot" aria-hidden="true">
                    <span className="mono">Progress</span>
                    <div className="pipeline-progress">
                      <i />
                    </div>
                  </div>
                </div>

                <div className="pipeline-panel-wrap">
                  <div className="pipeline-panel" id="pipe-panel">
                    <div className="pipe-panel-head">
                      <span className="mono">NIVEX-RUN-01 · PIPELINE</span>
                      <span className="pipe-live mono">
                        <i aria-hidden="true" />
                        step {pad(active + 1)} / {pad(count)}
                      </span>
                    </div>

                    <div className="pipe-panel-visual" aria-hidden="true">
                      <div className="pipe-orb">
                        <svg viewBox="0 0 320 320" focusable="false" aria-hidden="true">
                          <defs>
                            <radialGradient id="pipe-glow" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#8059E3" stopOpacity="0.45" />
                              <stop offset="65%" stopColor="#8059E3" stopOpacity="0.1" />
                              <stop offset="100%" stopColor="#8059E3" stopOpacity="0" />
                            </radialGradient>
                          </defs>
                          <circle cx="160" cy="160" r="156" fill="url(#pipe-glow)" />
                          <g className="orbit orbit--slow" style={{ transformOrigin: '160px 160px' }}>
                            <circle
                              cx="160"
                              cy="160"
                              r="142"
                              fill="none"
                              stroke="var(--line-2)"
                              strokeWidth="1"
                              strokeDasharray="2 9"
                            />
                            <circle cx="160" cy="18" r="4" fill="var(--accent-2)" />
                            <circle cx="302" cy="160" r="3" fill="var(--violet)" />
                          </g>
                          <g className="orbit orbit--rev" style={{ transformOrigin: '160px 160px' }}>
                            <circle
                              cx="160"
                              cy="160"
                              r="110"
                              fill="none"
                              stroke="var(--violet)"
                              strokeOpacity="0.55"
                              strokeWidth="1.6"
                              strokeDasharray="1 12"
                            />
                          </g>
                          <circle
                            cx="160"
                            cy="160"
                            r="82"
                            fill="var(--surface)"
                            stroke="var(--line-2)"
                            strokeWidth="1"
                          />
                          <circle
                            cx="160"
                            cy="160"
                            r="68"
                            fill="none"
                            stroke="var(--accent-2)"
                            strokeOpacity="0.5"
                            strokeWidth="1"
                            strokeDasharray="3 7"
                          />
                        </svg>
                        <span className="pipe-orb-no" key={`no-${active}`}>
                          {pad(active + 1)}
                        </span>
                        <span className="pipe-orb-label" key={`label-${active}`}>
                          {step.title}
                        </span>
                      </div>

                      <ol className="pipe-trace">
                        {agentPipeline.map((s, i) => (
                          <li
                            key={s.title}
                            className={`pipe-trace-row ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`.trim()}
                          >
                            <span className="pipe-trace-dot" />
                            <span className="pipe-trace-name">{s.title}</span>
                            <span className="pipe-trace-state">
                              {i < active ? 'done' : i === active ? 'running' : 'queued'}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="pipe-panel-body" key={active} aria-live="polite">
                      <h3>
                        <span>{pad(active + 1)}</span>
                        {step.title}
                      </h3>
                      <p>{step.detail}</p>
                    </div>

                    <div className="pipe-panel-foot" aria-hidden="true">
                      <div className="pipe-meter">
                        <i style={{ transform: `scaleX(${(active + 1) / count})` }} />
                      </div>
                      <span className="mono">{step.title}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <ol className="pipeline-static-grid">
                {agentPipeline.map((s, i) => (
                  <li className="pipe-static-card" key={s.title}>
                    <div className="pipe-static-top">
                      <span className="mono">{pad(i + 1)}</span>
                      <span className="pipe-static-dot" aria-hidden="true" />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.detail}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
