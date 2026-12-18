import { useEffect, useState } from 'react';
import { Brand } from '../ui/Logo';

type Phase = 'boot' | 'leaving' | 'done';

function shouldBoot(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    if (window.sessionStorage.getItem('nivex-booted')) return false;
  } catch {
    /* ignore */
  }
  return true;
}

/**
 * Opening sequence: a short console-style preloader that lifts like a curtain.
 * Runs once per session, never for reduced motion, and pauses hero animations
 * via `html.booting` until it leaves.
 */
export function BootSequence() {
  const [enabled] = useState(shouldBoot);
  const [phase, setPhase] = useState<Phase>(() => (enabled ? 'boot' : 'done'));
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('booting');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let raf = 0;
    const start = performance.now();
    const DURATION = 1400;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setPct(Math.round(100 * (1 - Math.pow(1 - p, 2))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const t1 = window.setTimeout(() => {
      root.classList.remove('booting');
      setPhase('leaving');
    }, 1650);
    const t2 = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem('nivex-booted', '1');
      } catch {
        /* ignore */
      }
      setPhase('done');
      document.body.style.overflow = prevOverflow;
    }, 2600);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      root.classList.remove('booting');
      document.body.style.overflow = prevOverflow;
    };
  }, [enabled]);

  if (phase === 'done') return null;

  return (
    <div
      className={`boot ${phase === 'leaving' ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Nivex Labs"
    >
      <div className="boot-grid" aria-hidden="true" />
      <div className="boot-glow" aria-hidden="true" />
      <div className="boot-inner">
        <div className="boot-top">
          <Brand />
          <span className="boot-est">Agent systems · Worldwide</span>
        </div>
        <div className="boot-mid">
          <div className="boot-word" aria-hidden="true">
            <span>NIVEX</span>
            <em>LABS</em>
          </div>
          <p>
            Initializing agents<span className="boot-ellipsis" aria-hidden="true" />
          </p>
        </div>
        <div className="boot-bottom">
          <div className="boot-meter" aria-hidden="true">
            <i style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
          <span className="boot-pct" aria-hidden="true">
            {String(pct).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
