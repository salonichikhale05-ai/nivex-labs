import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Brand } from '../ui/Logo';
import { Magnetic } from '../motion/interactions';
import { Button } from '../ui/primitives';
import { ThemeToggle } from './ThemeToggle';
import { ctaNav, primaryNav } from '../../config/navigation';
import { siteConfig } from '../../config/site';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastY = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    lastY.current = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (dialogRef.current?.open) {
          setHidden(false);
        } else if (y < 140) {
          setHidden(false);
        } else if (y > lastY.current + 6) {
          setHidden(true);
        } else if (y < lastY.current - 6) {
          setHidden(false);
        }
        lastY.current = y;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const raf = requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setHidden(false);
    setMenuOpen(true);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };

  const closeMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    setMenuOpen(false);
  };

  const menuLinks = primaryNav.filter((l) => l.to !== '/contact');

  return (
    <>
      <header
        className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}
        data-nav
      >
        <div className="nav-inner wrap wrap--wide">
          <Link to="/" className="nav-brand" aria-label="Nivex Labs — home">
            <Brand />
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {primaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`.trim()}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <ThemeToggle className="nav-theme" />
            <Magnetic className="nav-cta-wrap" strength={0.22}>
              <Button to={ctaNav.to} size="sm" variant="primary" className="nav-cta">
                {ctaNav.label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </Magnetic>
            <button
              type="button"
              className="nav-burger"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={openMenu}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        className="menu"
        aria-label="Site menu"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeMenu();
        }}
      >
        <div className="menu-inner">
          <div className="menu-top">
            <Link to="/" className="nav-brand" aria-label="Nivex Labs — home" onClick={closeMenu}>
              <Brand />
            </Link>
            <button
              ref={closeRef}
              type="button"
              className="menu-close"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav className="menu-links" aria-label="Mobile">
            {menuLinks.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `menu-link ${isActive ? 'is-active' : ''}`.trim()}
                onClick={closeMenu}
              >
                <span className="menu-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="menu-label">{item.label}</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </NavLink>
            ))}
          </nav>

          <div className="menu-foot">
            <Button to={ctaNav.to} variant="primary" size="lg" full onClick={closeMenu}>
              {ctaNav.label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Button>
            <div className="menu-meta">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <span>Software, AI &amp; automation · Worldwide</span>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
