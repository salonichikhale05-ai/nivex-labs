import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/hooks';

function finePointer(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/** Gently moves its child toward the pointer. */
export function Magnetic({
  children,
  strength = 0.28,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduced || !finePointer() || !ref.current) return;
    const b = ref.current.getBoundingClientRect();
    const x = (e.clientX - b.left - b.width / 2) * strength;
    const y = (e.clientY - b.top - b.height / 2) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <span ref={ref} className={`magnetic ${className}`.trim()} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  );
}

/** Pointer-tilt + moving sheen wrapper for cards. */
export function Tilt({
  children,
  max = 7,
  className = '',
  cursor,
}: {
  children: ReactNode;
  max?: number;
  className?: string;
  cursor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || !finePointer() || !ref.current) return;
    const el = ref.current;
    const b = el.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width;
    const py = (e.clientY - b.top) / b.height;
    el.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };
  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = '';
    ref.current.style.setProperty('--mx', '50%');
    ref.current.style.setProperty('--my', '50%');
  };

  return (
    <div
      ref={ref}
      className={`tilt ${className}`.trim()}
      data-cursor={cursor}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </div>
  );
}
