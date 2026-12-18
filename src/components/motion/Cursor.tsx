import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/hooks';

/** Fine-pointer custom cursor: a dot plus a trailing ring with contextual labels. */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot || !label) return;

    const root = document.documentElement;
    root.classList.add('has-cursor');

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let rx = tx;
    let ry = ty;
    let raf = 0;
    let visible = false;
    let onField = false;

    const show = () => {
      if (visible || onField) return;
      visible = true;
      ring.classList.add('is-visible');
      dot.classList.add('is-visible');
    };
    const hide = () => {
      visible = false;
      ring.classList.remove('is-visible', 'is-link', 'has-label');
      dot.classList.remove('is-visible');
      label.textContent = '';
    };

    const render = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!onField) show();
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      onField = Boolean(target.closest('input, textarea, select'));
      if (onField) {
        hide();
        return;
      }
      const labelled = target.closest<HTMLElement>('[data-cursor]');
      const interactive = target.closest('a, button, [role="button"], summary, label');
      if (labelled?.dataset.cursor) {
        label.textContent = labelled.dataset.cursor;
        ring.classList.add('has-label');
        ring.classList.remove('is-link');
      } else {
        label.textContent = '';
        ring.classList.remove('has-label');
        ring.classList.toggle('is-link', Boolean(interactive));
      }
      show();
    };

    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');
    const onLeave = () => hide();
    const onEnter = () => {
      if (!onField) show();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
      root.classList.remove('has-cursor');
    };
  }, [reduced]);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
