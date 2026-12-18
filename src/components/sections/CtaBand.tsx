import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { OrbitRings } from '../ui/Logo';
import { Magnetic } from '../motion/interactions';
import { Button } from '../ui/primitives';
import { Reveal } from '../motion/Reveal';

export function CtaBand({
  eyebrow = 'Start a conversation',
  title,
  copy,
  primary = { label: 'Build with us', to: '/contact' },
  secondary = { label: 'Explore services', to: '/services' },
}: {
  eyebrow?: string;
  title: ReactNode;
  copy: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}) {
  return (
    <section className="cta-section section" aria-labelledby="cta-title">
      <div className="wrap wrap--wide">
        <div className="cta-band">
          <div className="cta-band-glow" aria-hidden="true" />
          <div className="cta-band-grid grid-bg" aria-hidden="true" />
          <OrbitRings className="cta-band-rings" />
          <Reveal className="cta-band-inner" variant="up">
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="cta-title">{title}</h2>
            <p>{copy}</p>
            <div className="cta-actions">
              <Magnetic>
                <Button to={primary.to} size="lg" variant="lime">
                  {primary.label}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Button>
              </Magnetic>
              <Button to={secondary.to} size="lg" variant="outline">
                {secondary.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
