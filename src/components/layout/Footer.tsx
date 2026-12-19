import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Brand } from '../ui/Logo';
import { siteConfig } from '../../config/site';
import { primaryNav } from '../../config/navigation';
import { useReducedMotion } from '../../hooks/hooks';

const columns = [
  {
    title: 'Explore',
    links: primaryNav.filter((l) =>
      ['/services', '/solutions', '/case-studies', '/industries'].includes(l.to),
    ),
  },
  {
    title: 'Studio',
    links: primaryNav.filter((l) => ['/technology', '/about', '/contact'].includes(l.to)),
  },
];

const YEAR = new Date().getFullYear();

export function Footer() {
  const giantRef = useRef<HTMLDivElement>(null);
  const [giantInView, setGiantInView] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );
  const reduced = useReducedMotion();
  const giantShown = giantInView || reduced;

  useEffect(() => {
    if (reduced || giantInView) return;
    const el = giantRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setGiantInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, giantInView]);

  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="wrap wrap--wide">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" aria-label="Nivex Labs — home" className="footer-logo">
              <Brand />
            </Link>
            <p>
              A full-service software and AI agency. We design, build and run web products, backend
              systems, cloud infrastructure, data platforms and AI automations — and stay accountable
              once they are live.
            </p>
            <a className="footer-mail" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="footer-cols">
            {columns.map((col) => (
              <div className="footer-col" key={col.title}>
                <h2>{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="footer-col">
              <h2>Connect</h2>
              <ul>
                <li>
                  <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${siteConfig.email}`}>Email us</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          ref={giantRef}
          className={`footer-giant ${giantShown ? 'is-in' : ''}`.trim()}
          aria-hidden="true"
        >
          {'NIVEX'.split('').map((ch, i) => (
            <span
              className="footer-letter"
              key={`${ch}-${i}`}
              style={{ '--i': i } as CSSProperties}
            >
              {ch}
            </span>
          ))}
          <span className="footer-dot" />
        </div>

        <div className="footer-bottom">
          <span>© {YEAR} Nivex Labs. All rights reserved.</span>
          <span className="footer-bottom-mid">Software, AI &amp; automation · Worldwide</span>
          <button type="button" className="footer-top-btn" onClick={toTop}>
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
