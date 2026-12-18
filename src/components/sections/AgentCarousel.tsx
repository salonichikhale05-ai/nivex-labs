import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { agents } from '../../data/content';
import { Icon } from '../ui/Icon';
import { Tilt } from '../motion/interactions';
import { Topline } from '../ui/primitives';
import { useMediaQuery, useReducedMotion } from '../../hooks/hooks';

const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);
const pad = (n: number) => String(n).padStart(2, '0');

export function AgentCarousel() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery('(min-width: 901px)');
  const pinned = desktop && !reduced;
  const count = agents.length;

  const scrollyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const progressRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLLIElement | null)[]>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  const setStep = useCallback((idx: number) => {
    if (idx === activeRef.current) return;
    activeRef.current = idx;
    setActive(idx);
  }, []);

  const moveTo = useCallback(
    (nextIndex: number) => {
      const next = clamp(nextIndex, 0, count - 1);
      if (next === activeRef.current) return;

      if (pinned) {
        const scrolly = scrollyRef.current;
        if (!scrolly) return;
        const total = Math.max(0, scrolly.offsetHeight - window.innerHeight);
        const start = scrolly.getBoundingClientRect().top + window.scrollY;
        const p = count > 1 ? next / (count - 1) : 0;
        window.scrollTo({ top: start + total * p, behavior: 'smooth' });
        return;
      }

      const vp = viewportRef.current;
      const track = trackRef.current;
      const slide = slideRefs.current[next];
      if (!vp || !track || !slide) return;
      const vpRect = vp.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const padLeft = Number.parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const max = Math.max(0, vp.scrollWidth - vp.clientWidth);
      const aligned = vp.scrollLeft + slideRect.left - vpRect.left - padLeft;
      const left = next === count - 1 ? max : clamp(aligned, 0, max);
      activeRef.current = next;
      setActive(next);
      vp.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
    },
    [count, pinned, reduced],
  );

  useEffect(() => {
    if (!pinned) return;
    const scrolly = scrollyRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    const slides = slideRefs.current.slice(0, count);
    if (!scrolly || !track) return;

    let distance = 0;
    let baseCenters: number[] = [];
    let target = 0;
    let current = 0;
    let running = false;
    let rafId = 0;
    let cancelled = false;

    const apply = () => {
      const x = current * distance;
      scrolly.style.setProperty('--agents-x', `${(-x).toFixed(2)}px`);
      scrolly.style.setProperty('--agents-p', current.toFixed(4));
      if (progress) progress.style.transform = `scaleX(${current.toFixed(4)})`;
      setStep(distance > 0 ? Math.round(current * (count - 1)) : 0);

      const vw = window.innerWidth;
      for (let i = 0; i < count; i += 1) {
        const slide = slides[i];
        if (!slide) continue;
        const center = (baseCenters[i] ?? 0) - x;
        const rel = clamp((center - vw / 2) / (vw / 2), -1.15, 1.15);
        slide.style.setProperty('--par', rel.toFixed(3));
      }
    };

    const measure = () => {
      const trackRect = track.getBoundingClientRect();
      baseCenters = slides.map((slide) => {
        if (!slide) return 0;
        const r = slide.getBoundingClientRect();
        return r.left - trackRect.left + r.width / 2;
      });
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      const travel = distance * 1.15;
      const stageH = stageRef.current?.offsetHeight ?? window.innerHeight;
      scrolly.style.height = `${Math.round(stageH + travel)}px`;
      const rect = scrolly.getBoundingClientRect();
      const total = Math.max(0, scrolly.offsetHeight - window.innerHeight);
      target = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
      current = target;
      apply();
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0005) {
        current = target;
        apply();
        running = false;
        rafId = 0;
        return;
      }
      current += diff * 0.16;
      apply();
      rafId = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const rect = scrolly.getBoundingClientRect();
      const total = Math.max(0, scrolly.offsetHeight - window.innerHeight);
      target = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
      schedule();
    };

    const onResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      running = false;
      rafId = 0;
      measure();
    };

    const init = requestAnimationFrame(measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const fonts = document.fonts;
    const onFonts = () => {
      if (!cancelled) measure();
    };
    fonts?.ready.then(onFonts).catch(() => {});

    return () => {
      cancelled = true;
      cancelAnimationFrame(init);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      scrolly.style.removeProperty('height');
      scrolly.style.removeProperty('--agents-x');
      scrolly.style.removeProperty('--agents-p');
      slides.forEach((slide) => slide?.style.removeProperty('--par'));
      if (progress) progress.style.removeProperty('transform');
    };
  }, [pinned, count, setStep]);

  useEffect(() => {
    if (pinned) return;
    const vp = viewportRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    const slides = slideRefs.current.slice(0, count);
    if (!vp || !track) return;

    let rafId = 0;

    const update = () => {
      const max = Math.max(0, vp.scrollWidth - vp.clientWidth);
      const p = max > 0 ? clamp(vp.scrollLeft / max, 0, 1) : 0;
      if (progress) progress.style.transform = `scaleX(${p.toFixed(4)})`;

      const padLeft = Number.parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const ref = vp.getBoundingClientRect().left + padLeft;
      let nearest = 0;
      let best = Infinity;
      slides.forEach((slide, i) => {
        if (!slide) return;
        const d = Math.abs(slide.getBoundingClientRect().left - ref);
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      if (max > 0 && max - vp.scrollLeft <= 4) nearest = count - 1;
      setStep(nearest);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    const init = requestAnimationFrame(() => {
      activeRef.current = 0;
      setActive(0);
      update();
    });

    vp.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(init);
      if (rafId) cancelAnimationFrame(rafId);
      vp.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (progress) progress.style.removeProperty('transform');
    };
  }, [pinned, count, setStep]);

  const go = (dir: 1 | -1) => moveTo(activeRef.current + dir);

  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      moveTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      moveTo(count - 1);
    }
  };

  return (
    <section className="agents-section" aria-labelledby="agents-title">
      <div ref={scrollyRef} className={`agents-scrolly ${pinned ? 'is-pinned' : 'is-native'}`}>
        <div className="agents-sticky" ref={stageRef}>
          <div className="agents-ghost" aria-hidden="true">
            OUTCOMES
          </div>

          <div className="wrap wrap--wide agents-head">
            <Topline
              left="Example agents / Blueprints"
              right={`${count} patterns · one outcome each`}
            />
            <div className="agents-head-row">
              <div className="agents-title-block">
                <span className="eyebrow">Agents we build</span>
                <h2 id="agents-title">
                  Agents that <em>own</em> an outcome.
                </h2>
              </div>
              <div className="agents-bar">
                <p>
                  Six blueprints we adapt to your systems. Each takes a clear input, uses your tools
                  and leaves behind a finished, checkable outcome.
                </p>
                <div className="agents-controls">
                  <span className="agents-count mono" aria-hidden="true">
                    <b>{pad(active + 1)}</b> / {pad(count)}
                  </span>
                  <div className="agents-nav">
                    <button
                      type="button"
                      className="round-btn"
                      onClick={() => go(-1)}
                      disabled={active === 0}
                      aria-label="Previous agent blueprint"
                    >
                      <ChevronLeft size={19} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="round-btn"
                      onClick={() => go(1)}
                      disabled={active === count - 1}
                      aria-label="Next agent blueprint"
                    >
                      <ChevronRight size={19} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="agents-viewport" ref={viewportRef}>
            <ul
              className="agents-track"
              ref={trackRef}
              onKeyDown={onKey}
              tabIndex={0}
              aria-label="Example agent blueprints. Use left and right arrow keys to step through."
            >
              {agents.map((agent, i) => (
                <li
                  className="agent-slide"
                  key={agent.name}
                  ref={(el) => {
                    slideRefs.current[i] = el;
                  }}
                >
                  <div className="agent-parallax">
                    <Tilt className="agent-tilt" cursor="Blueprint" max={4}>
                      <article className="agent-card">
                        <span className="agent-ghost-no" aria-hidden="true">
                          {pad(i + 1)}
                        </span>
                        <div className="agent-top">
                          <span className="agent-icon">
                            <Icon name={agent.icon} size={21} />
                          </span>
                          <span className="agent-role mono">{agent.role}</span>
                          <span className="agent-idx mono">
                            {pad(i + 1)} / {pad(count)}
                          </span>
                        </div>
                        <h3>{agent.name}</h3>
                        <p>{agent.description}</p>
                        <dl className="agent-io">
                          <div>
                            <dt>Input</dt>
                            <dd>{agent.inputs.join(' · ')}</dd>
                          </div>
                          <div>
                            <dt>Tools</dt>
                            <dd>{agent.tools.join(' · ')}</dd>
                          </div>
                          <div>
                            <dt>Output</dt>
                            <dd className="agent-out">{agent.output}</dd>
                          </div>
                        </dl>
                        <div className="agent-flow" aria-hidden="true">
                          {agent.actions.map((action, ai) => (
                            <span key={action}>
                              {action}
                              {ai < agent.actions.length - 1 ? <i>→</i> : null}
                            </span>
                          ))}
                        </div>
                      </article>
                    </Tilt>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="wrap wrap--wide agents-foot">
            <span className="agents-hint mono">
              {pinned ? 'Scroll to travel through the gallery' : 'Swipe or drag to explore'}
            </span>
            <span className="agents-hint agents-hint-keys mono">
              <kbd>←</kbd>
              <kbd>→</kbd>
              step through
            </span>
            <div className="agents-progress" aria-hidden="true">
              <i ref={progressRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
