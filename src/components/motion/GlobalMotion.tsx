import { useLayoutEffect } from 'react';

/**
 * Page-level scroll choreography: a light parallax on the home hero.
 * Mounted inside the keyed route wrapper so it re-initialises on navigation.
 */
export function GlobalMotion() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hero = document.querySelector<HTMLElement>('.hero');
    const visual = hero?.querySelector<HTMLElement>('.hero-visual-inner');
    const copy = hero?.querySelector<HTMLElement>('.hero-copy');
    if (!hero || !visual || !copy) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const height = hero.offsetHeight;
      if (!height) return;
      const p = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / height));
      visual.style.transform = p > 0 ? `translate3d(0, ${(-12 * p).toFixed(2)}%, 0)` : '';
      copy.style.transform = p > 0 ? `translate3d(0, ${(-7 * p).toFixed(2)}%, 0)` : '';
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      visual.style.removeProperty('transform');
      copy.style.removeProperty('transform');
    };
  }, []);

  return null;
}
