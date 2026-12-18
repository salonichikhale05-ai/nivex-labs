import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/hooks';

/** Tiny sparks thrown from the pointer on click/tap; purely decorative. */
export function SparkField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = ref.current?.parentElement;
    const layer = ref.current;
    if (!host || !layer || reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const onDown = (e: PointerEvent) => {
      const r = layer.getBoundingClientRect();
      const count = 11;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement('i');
        spark.className = 'spark';
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.45;
        const dist = 28 + Math.random() * 42;
        spark.style.left = `${e.clientX - r.left}px`;
        spark.style.top = `${e.clientY - r.top}px`;
        spark.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        spark.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        spark.style.setProperty('--sz', `${2 + Math.random() * 3.5}px`);
        spark.style.setProperty('--c', i % 3 === 0 ? '#c6e85c' : i % 3 === 1 ? '#b9a2ff' : '#ffffff');
        spark.style.animationDuration = `${420 + Math.random() * 280}ms`;
        layer.appendChild(spark);
        spark.addEventListener('animationend', () => spark.remove(), { once: true });
        window.setTimeout(() => spark.remove(), 900);
      }
    };

    host.addEventListener('pointerdown', onDown);
    return () => host.removeEventListener('pointerdown', onDown);
  }, [reduced]);

  return <div ref={ref} className={`spark-field ${className}`.trim()} aria-hidden="true" />;
}
