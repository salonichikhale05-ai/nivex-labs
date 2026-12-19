import { services } from '../data/services';
import { industries, processSteps } from '../data/content';
import { useSEO } from '../lib/seo';
import { PageHero } from '../components/sections/PageHero';
import { ServiceGrid } from '../components/sections/ServiceCard';
import { CtaBand } from '../components/sections/CtaBand';
import { Topline } from '../components/ui/primitives';

export default function Services() {
  useSEO({
    title: 'Software, AI & Automation Services',
    description:
      'Full-service software, AI and automation services: custom software, AI engineering, AI automation, web products, UX/UI design, cloud architecture and data engineering.',
    path: '/services',
  });

  return (
    <>
      <PageHero
        index="01"
        kicker="Services"
        title={[
          'Services built around',
          <>
            <em>outcomes,</em> not demos.
          </>,
        ]}
        copy={`${services.length} service lines, one accountable team. From the first product sketch to cloud infrastructure and AI automation, we design, build and run the whole system — measured, monitored and yours to own.`}
        aside={
          <dl className="page-aside-list">
            <div>
              <dt>Service lines</dt>
              <dd>{String(services.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Delivery phases</dt>
              <dd>{String(processSteps.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Industries</dt>
              <dd>{String(industries.length).padStart(2, '0')}</dd>
            </div>
          </dl>
        }
      />

      <section className="section catalog-section" aria-labelledby="catalog-title">
        <div className="wrap">
          <h2 id="catalog-title" className="sr-only">
            Service catalog
          </h2>
          <Topline
            left="Catalog / Everything we build"
            right="Mix and match — most projects combine two or three"
          />
          <ServiceGrid items={services} showCta />
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure where to start?"
        title={
          <>
            Not sure which service you <em>need?</em>
          </>
        }
        copy="Describe what you want to build, fix or automate. We'll tell you which service lines fit — or whether a simpler approach would serve you better."
        primary={{ label: 'Talk to us', to: '/contact' }}
        secondary={{ label: 'Browse solutions', to: '/solutions' }}
      />
    </>
  );
}
