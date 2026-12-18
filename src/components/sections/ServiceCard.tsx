import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '../../data/services';
import { Icon } from '../ui/Icon';
import { Reveal } from '../motion/Reveal';
import { Tilt } from '../motion/interactions';

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal className="svc-cell" delay={(index % 3) * 0.07}>
      <Tilt className="svc-tilt" cursor="Explore" max={5}>
        <Link
          to={`/services/${service.slug}`}
          className="svc"
          data-tone={index % 3}
          aria-label={`${service.title} — view service`}
        >
          <span className="svc-glow" aria-hidden="true" />
          <span className="svc-sheen" aria-hidden="true" />
          <div className="svc-top">
            <span className="svc-icon">
              <Icon name={service.icon} size={22} />
            </span>
            <span className="svc-no">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <div className="svc-body">
            <span className="svc-eyebrow">{service.eyebrow}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
          <div className="svc-foot">
            <span className="svc-tags">
              {service.integrations.slice(0, 3).map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </span>
            <span className="svc-arrow" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </Link>
      </Tilt>
    </Reveal>
  );
}

export function ServiceCtaTile({ index }: { index: number }) {
  return (
    <Reveal className="svc-cell" delay={(index % 3) * 0.07}>
      <Tilt className="svc-tilt" cursor="Talk to us" max={5}>
        <Link
          to="/contact"
          className="svc svc--cta"
          data-tone="3"
          aria-label="Have a process that doesn't fit a box? Start a conversation"
        >
          <span className="svc-glow" aria-hidden="true" />
          <div className="svc-cta-body">
            <span className="svc-eyebrow">Something else in mind?</span>
            <h3>
              Have a process that <em>doesn&rsquo;t fit</em> a box?
            </h3>
            <p>
              Bring us the messy, repetitive, high-stakes workflow. We&rsquo;ll map it and tell you
              honestly what to build — and whether automation is the right answer.
            </p>
          </div>
          <div className="svc-foot">
            <span className="svc-cta-link">
              Start a conversation
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </Tilt>
    </Reveal>
  );
}

export function ServiceGrid({ items, showCta = false }: { items: Service[]; showCta?: boolean }) {
  return (
    <div className="svc-grid">
      {items.map((service, i) => (
        <ServiceCard key={service.slug} service={service} index={i} />
      ))}
      {showCta ? <ServiceCtaTile index={items.length} /> : null}
    </div>
  );
}
