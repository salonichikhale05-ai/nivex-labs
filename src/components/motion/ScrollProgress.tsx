import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/hooks';

export function ScrollProgress() {
  const barRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let raf = 0;
    let target = 0;
    let current = 0;

    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const paint = () => {
      bar.style.transform = `scaleX(${current.toFixed(4)})`;
    };

    const tick = () => {
      raf = 0;
      const diff = target - current;
      if (Math.abs(diff) < 0.0005) {
        current = target;
        paint();
        return;
      }
      current += diff * 0.18;
      paint();
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measure();
      if (reduced) {
        current = target;
        paint();
        return;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    current = target;
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname, reduced]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <i ref={barRef} />
    </div>
  );
}
