import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { solutions } from '../../data/content';
import { services } from '../../data/services';
import { Icon } from '../ui/Icon';
import { useReducedMotion } from '../../hooks/hooks';

export function SolutionsExplorer() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = solutions.length;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setInView(entry.isIntersecting)),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || paused || reduced) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % count), 4800);
    return () => window.clearInterval(id);
  }, [auto, inView, paused, reduced, count]);

  const select = (i: number, focus = false) => {
    const next = (i + count) % count;
    setAuto(false);
    setActive(next);
    if (focus) requestAnimationFrame(() => tabRefs.current[next]?.focus());
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % count;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  };

  const current = solutions[active];
  const related = current.services
    .map((name) => services.find((s) => s.title === name))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const manual = !auto || reduced;
  const live = auto && inView && !paused && !reduced;

  return (
    <div
      className={`sol-explorer ${manual ? 'is-manual' : ''} ${live ? 'is-live' : ''} ${paused ? 'is-paused' : ''}`.trim()}
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="sol-rail" role="tablist" aria-orientation="vertical" aria-label="Solutions by business problem">
        {solutions.map((s, i) => (
          <button
            key={s.title}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`sol-tab-${i}`}
            aria-selected={active === i}
            aria-controls="sol-panel"
            tabIndex={active === i ? 0 : -1}
            className={`sol-tab ${active === i ? 'is-active' : ''}`.trim()}
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="sol-tab-no mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="sol-tab-label">{s.title}</span>
            <span className="sol-tab-icon" aria-hidden="true">
              <Icon name={s.icon} size={17} />
            </span>
          </button>
        ))}
      </div>

      <div className="sol-panel-wrap">
        <div className="sol-panel" id="sol-panel" role="tabpanel" aria-labelledby={`sol-tab-${active}`} tabIndex={0}>
          <span className="sol-panel-glow" aria-hidden="true" />
          <div className="sol-panel-top">
            <span className="sol-panel-icon">
              <Icon name={current.icon} size={25} />
            </span>
            <span className="sol-count mono">
              {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          <div className="sol-panel-body" key={active}>
            <h3>{current.title}</h3>
            <div className="sol-row">
              <span className="sol-k mono">The problem</span>
              <p>{current.problem}</p>
            </div>
            <div className="sol-row sol-row--out">
              <span className="sol-k mono">With Nivex</span>
              <p>{current.outcome}</p>
            </div>
            <div className="sol-services">
              <span className="sol-k mono">Services involved</span>
              <div className="sol-chips">
                {related.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="sol-chip">
                    {s.title}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="sol-panel-foot">
            <p>Every engagement starts with the problem — not a product demo.</p>
            <Link to="/contact" className="link-arrow">
              Talk through yours
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="sol-progress" aria-hidden="true">
            <i key={`${active}-${auto}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
