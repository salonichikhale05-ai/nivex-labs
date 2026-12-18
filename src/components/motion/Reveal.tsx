import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/hooks';

type RevealProps = {
  children: ReactNode;
  variant?: 'up' | 'fade' | 'scale' | 'left' | 'right' | 'clip';
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'span' | 'article' | 'figure';
  className?: string;
  style?: CSSProperties;
};

export function Reveal({ children, variant = 'up', delay = 0, as = 'div', className = '', style }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');
  const reduced = useReducedMotion();
  const shown = visible || reduced;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || visible) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, visible]);

  const Tag = as as 'div';
  const delayStyle = { ...(style ?? {}), '--rd': `${delay}s` } as CSSProperties;

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`.trim()}
      data-variant={variant}
      style={delayStyle}
    >
      {children}
    </Tag>
  );
}

export function Counter({
  to,
  pad = 0,
  suffix = '',
  duration = 1500,
  className = '',
}: {
  to: number;
  pad?: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let started = false;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(to * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            run();
            io.disconnect();
          }
        });
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, reduced]);

  const shown = reduced ? to : value;
  const text = pad > 0 ? String(shown).padStart(pad, '0') : shown.toLocaleString();
  return (
    <span ref={ref} className={className}>
      {text}
      {suffix}
    </span>
  );
}
