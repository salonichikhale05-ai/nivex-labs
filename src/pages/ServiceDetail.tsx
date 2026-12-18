import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { getService, services } from '../data/services';
import { useSEO } from '../lib/seo';
import { Button, Topline } from '../components/ui/primitives';
import { Icon } from '../components/ui/Icon';
import { OrbitRings } from '../components/ui/Logo';
import { Reveal } from '../components/motion/Reveal';
import { Magnetic } from '../components/motion/interactions';
import { ServiceCard } from '../components/sections/ServiceCard';
import { CtaBand } from '../components/sections/CtaBand';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug) : undefined;

  useSEO({
    title: service ? service.title : 'Service not found',
    description: service?.description ?? 'This service could not be found in the Nivex Labs catalog.',
    path: `/services/${slug ?? ''}`,
  });

  if (!service) {
    return (
      <section className="section detail-missing">
        <div className="wrap wrap--narrow">
          <span className="eyebrow">404 · Services</span>
          <h1 className="h1">That service isn&rsquo;t in the catalog.</h1>
          <p className="lead">
            The link may be outdated. Browse the full catalog to find the right service line.
          </p>
          <div className="hero-actions">
            <Button to="/services" variant="primary" size="lg">
              View all services
              <ArrowUpRight size={17} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const index = services.findIndex((s) => s.slug === service.slug);
  const related = [...services.slice(index + 1), ...services.slice(0, index)].slice(0, 3);

  return (
    <>
      <section className="detail-hero" aria-labelledby="detail-title">
        <div className="detail-hero-bg" aria-hidden="true">
          <div className="detail-glow" />
          <div className="grid-bg detail-grid" />
        </div>
        <div className="wrap wrap--wide">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="detail-hero-grid">
            <div className="detail-copy">
              <span className="eyebrow" data-hero-in style={{ '--i': 0 } as CSSProperties}>
                Service {String(index + 1).padStart(2, '0')} · {service.eyebrow}
              </span>
              <h1 id="detail-title" className="detail-title" data-hero-in style={{ '--i': 1 } as CSSProperties}>
                {service.title}
              </h1>
              <p className="detail-headline" data-hero-in style={{ '--i': 2 } as CSSProperties}>
                {service.headline}
              </p>
              <p className="lead" data-hero-in style={{ '--i': 3 } as CSSProperties}>
                {service.longDescription}
              </p>
              <div className="hero-actions" data-hero-in style={{ '--i': 4 } as CSSProperties}>
                <Magnetic>
                  <Button to="/contact" size="lg" variant="primary">
                    Discuss this service
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Button>
                </Magnetic>
                <Button to="/services" size="lg" variant="outline">
                  All services
                </Button>
              </div>
            </div>

            <div className="detail-figure" data-hero-in style={{ '--i': 2 } as CSSProperties}>
              <div className="detail-orbit">
                <OrbitRings className="detail-rings" />
                <div className="detail-tile">
                  <span className="detail-tile-no mono">{String(index + 1).padStart(2, '0')}</span>
                  <span className="detail-tile-icon">
                    <Icon name={service.icon} size={42} strokeWidth={1.5} />
                  </span>
                  <span className="detail-tile-label mono">{service.eyebrow}</span>
                </div>
              </div>
              <ul className="detail-impact">
                {service.impact.map((im) => (
                  <li key={im.label}>
                    <b>{im.metric}</b>
                    <span>{im.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section detail-body">
        <div className="wrap">
          <div className="detail-layout">
            <div className="detail-main">
              <Reveal className="detail-block">
                <span className="eyebrow">Capabilities</span>
                <h2>What we build</h2>
                <ul className="check-list">
                  {service.capabilities.map((cap) => (
                    <li key={cap}>
                      <span className="check-mark" aria-hidden="true">
                        <Check size={13} strokeWidth={2.6} />
                      </span>
                      {cap}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="detail-block" delay={0.05}>
                <span className="eyebrow">How it works</span>
                <h2>The workflow we ship</h2>
                <ol className="flow-steps">
                  {service.workflow.map((step, i) => (
                    <li key={step.title}>
                      <span className="flow-no mono">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal className="detail-block" delay={0.05}>
                <span className="eyebrow">Where it fits</span>
                <h2>Common use cases</h2>
                <div className="detail-usecases">
                  {service.useCases.map((uc, i) => (
                    <article className="detail-uc" key={uc.title}>
                      <span className="detail-uc-no mono">{String(i + 1).padStart(2, '0')}</span>
                      <h3>{uc.title}</h3>
                      <p>{uc.detail}</p>
                    </article>
                  ))}
                </div>
              </Reveal>
            </div>

            <aside className="detail-aside" aria-label="Service summary">
              <Reveal>
                <div className="detail-card">
                  <span className="mono detail-card-k">Technologies</span>
                  <ul className="tag-list">
                    {service.technologies.map((t) => (
                      <li className="tag" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.06}>
                <div className="detail-card">
                  <span className="mono detail-card-k">Integrates with</span>
                  <ul className="tag-list">
                    {service.integrations.map((t) => (
                      <li className="tag" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="detail-card detail-card--cta">
                  <span className="mono detail-card-k">Have this problem?</span>
                  <p>We&rsquo;ll walk through your goals and current systems, then show what we&rsquo;d build.</p>
                  <Button to="/contact" variant="lime" size="md">
                    Talk it through
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Button>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <section className="section detail-related section--bg2" aria-labelledby="related-title">
        <div className="wrap">
          <Topline left="Related services" right="Keep exploring" />
          <h2 id="related-title" className="detail-related-title">
            Often paired with <em>{service.title}.</em>
          </h2>
          <div className="svc-grid svc-grid--three">
            {related.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title={
          <>
            Put <em>{service.title.toLowerCase()}</em> to work.
          </>
        }
        copy="Start with one workflow, one team and a measurable baseline. We'll map the process and show you what production-ready looks like."
        secondary={{ label: 'All services', to: '/services' }}
      />
    </>
  );
}
