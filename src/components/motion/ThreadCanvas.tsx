import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/hooks';

type Point = { x: number; y: number; t: number };

const LIFE = 760;
const VIOLET = '128, 89, 227';
const LIME = '198, 232, 92';

/**
 * A disappearing thread that follows the pointer across its parent element.
 * Decorative, fine-pointer only, and disabled for reduced motion.
 */
export function ThreadCanvas({ className = '' }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const host = wrap?.parentElement;
    if (!wrap || !canvas || !host || reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let points: Point[] = [];

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, w, h);
      points = points.filter((p) => now - p.t < LIFE);

      if (points.length > 1) {
        ctx.lineCap = 'round';
        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1];
          const b = points[i];
          const alpha = Math.max(0, 1 - (now - b.t) / LIFE);
          if (alpha <= 0) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${VIOLET}, ${alpha * 0.5})`;
          ctx.lineWidth = 1 + alpha * 2.4;
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${LIME}, ${alpha * 0.4})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
        const head = points[points.length - 1];
        const ha = Math.max(0, 1 - (now - head.t) / LIFE);
        ctx.beginPath();
        ctx.arc(head.x, head.y, 3 + ha * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${LIME}, ${ha * 0.9})`;
        ctx.fill();
      }

      if (points.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < -80 || y < -80 || x > w + 80 || y > h + 80) return;
      const last = points[points.length - 1];
      if (last && Math.hypot(x - last.x, y - last.y) < 6) return;
      points.push({ x, y, t: performance.now() });
      if (points.length > 90) points.shift();
      kick();
    };

    host.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      host.removeEventListener('pointermove', onMove);
      ro.disconnect();
      cancelAnimationFrame(raf);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      points = [];
    };
  }, [reduced]);

  return (
    <div ref={wrapRef} className={`thread-field ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
