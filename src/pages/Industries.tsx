import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { industries } from '../data/content';
import { PageHero } from '../components/sections/PageHero';
import { CtaBand } from '../components/sections/CtaBand';
import { SectionHead, Topline } from '../components/ui/primitives';
import { Reveal } from '../components/motion/Reveal';
import { Icon } from '../components/ui/Icon';

export default function Industries() {
  useSEO({
    title: 'Software & AI Solutions by Industry',
    description:
      'Software, AI and automation for healthcare, finance, e-commerce, real estate, logistics, professional services, SaaS, education, manufacturing, HR, legal and insurance teams.',
    path: '/industries',
  });

  const totalFlows = industries.reduce((sum, ind) => sum + ind.examples.length, 0);

  return (
    <>
      <PageHero
        index="03"
        kicker="Industries"
        title={['Deep in the workflows', <>that <em>move</em> your industry.</>]}
        copy="We don't lead with vertical jargon. We look for the same primitives everywhere — intake, workflow, data, verification, reporting — and build software and automation around how your work actually moves."
        aside={
          <dl className="page-aside-list">
            <div>
              <dt>Industries</dt>
              <dd>{String(industries.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Common flows mapped</dt>
              <dd>{String(totalFlows).padStart(2, '0')}</dd>
            </div>
          </dl>
        }
      />

      <section className="section industries-section" aria-labelledby="industries-title">
        <div className="wrap">
          <Topline left="Industries / Where we go deep" right="Examples, not exhaustive lists" />
          <SectionHead
            id="industries-title"
            eyebrow="Sector map"
            title={
              <>
                Every industry has its <em>patterned</em> work.
              </>
            }
            copy="These are the sectors where teams most often bring us a product to build or a process to improve — with the kinds of workflows that tend to come up first."
          />

          <div className="ind-grid">
            {industries.map((ind, i) => (
              <Reveal as="article" className="ind-card" key={ind.name} delay={(i % 3) * 0.06}>
                <span className="ind-glow" aria-hidden="true" />
                <div className="ind-head">
                  <span className="ind-icon">
                    <Icon name={ind.icon} size={23} />
                  </span>
                  <span className="ind-no mono">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{ind.name}</h3>
                <span className="ind-k mono">Common starting points</span>
                <ul className="ind-examples">
                  {ind.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
                <Link to="/contact" className="ind-link">
                  Discuss a workflow
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Don't see your sector?"
        title={
          <>
            The same patterns show up <em>everywhere.</em>
          </>
        }
        copy="If the work is repetitive, rule-bound and data-heavy, there is probably a system that can help. Tell us what your team does by hand and we'll map the pattern."
        secondary={{ label: 'See the solutions', to: '/solutions' }}
      />
    </>
  );
}
