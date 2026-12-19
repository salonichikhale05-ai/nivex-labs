import { Check, Minus } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { processSteps } from '../data/content';
import { services } from '../data/services';
import { PageHero } from '../components/sections/PageHero';
import { ProcessList } from '../components/sections/ProcessList';
import { CtaBand } from '../components/sections/CtaBand';
import { SectionHead, Topline } from '../components/ui/primitives';
import { Reveal } from '../components/motion/Reveal';

const beliefs = [
  {
    title: 'Production over prototypes',
    detail:
      'A prototype that never leaves the notebook creates no value. We design for real users, uptime, evaluation and clean failure from the first sprint.',
  },
  {
    title: 'People stay in command',
    detail:
      'Automation is a dial, not a switch. We place approvals, limits and escalation paths exactly where your risk lives.',
  },
  {
    title: 'You own what we build',
    detail:
      'Code, infrastructure, documentation and runbooks are delivered into your accounts. No black boxes, no hostage dynamics.',
  },
  {
    title: 'Measure what matters',
    detail:
      'Hours returned, conversion, turnaround time, error rate, cost per run. If we cannot measure the outcome, we do not call it done.',
  },
];

const fitYes = [
  'You need a product built, a platform modernised or a workflow automated',
  'You want one accountable team across strategy, design, engineering and cloud',
  'You have real users or operations, and someone who owns the outcome',
  'You want a production system, not a demo or a slide deck',
];

const fitNo = [
  'You need a research lab for a moonshot',
  'You want an unaccountable prototype with no owner',
  'No one can agree on what success looks like',
  'The requirements change completely every week',
];

export default function About() {
  useSEO({
    title: 'About Our Software & AI Agency',
    description:
      'Nivex Labs is a full-service software and AI agency. Meet the team that designs, builds and runs web products, backend systems, cloud infrastructure, data platforms and AI automations.',
    path: '/about',
  });

  const phases = processSteps.length;

  return (
    <>
      <PageHero
        index="05"
        kicker="About"
        title={['We design, build and run', <>software, AI &amp; <em>automation.</em></>]}
        copy="Nivex Labs is a full-service software and AI agency. We bring strategy, design, engineering and cloud together under one accountable team, building products and automations that hold up in production — and staying accountable once they are live."
        aside={
          <dl className="page-aside-list">
            <div>
              <dt>Service lines</dt>
              <dd>{String(services.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Delivery phases</dt>
              <dd>{String(phases).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Operating principles</dt>
              <dd>04</dd>
            </div>
          </dl>
        }
      />

      <section className="section beliefs-section" aria-labelledby="beliefs-title">
        <div className="wrap">
          <Topline left="What we believe / Manifesto" right="Written down. Used weekly." />
          <SectionHead
            id="beliefs-title"
            eyebrow="Manifesto"
            title={
              <>
                Demos are easy. <em>Production</em> is the job.
              </>
            }
            copy="The market is loud with prototypes and pilots. Our bet is simpler: teams need software and automation that quietly does the work, shows its reasoning and stops when something looks wrong."
          />
          <ol className="belief-list">
            {beliefs.map((b, i) => (
              <Reveal as="li" className="belief-item" key={b.title} delay={(i % 2) * 0.06}>
                <span className="belief-no mono">{String(i + 1).padStart(2, '0')}</span>
                <div className="belief-body">
                  <h3>{b.title}</h3>
                  <p>{b.detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--bg2 about-process" aria-labelledby="about-process-title">
        <div className="wrap">
          <Topline left={`Process / ${phases} phases`} right="Weekly demos · Production first" />
          <SectionHead
            id="about-process-title"
            eyebrow="How we work"
            title={
              <>
                From first map to <em>full rollout.</em>
              </>
            }
            copy="Short feedback loops, real data in every demo and a launch into your cloud that is treated as a beginning — not a finish line."
          />
          <ProcessList />
        </div>
      </section>

      <section className="section fit-section" aria-labelledby="fit-title">
        <div className="wrap">
          <Topline left="Fit / Honest assessment" right="We'd rather be useful than booked" />
          <SectionHead
            id="fit-title"
            eyebrow="Working together"
            title={
              <>
                We&rsquo;re a fit when it&rsquo;s <em>mutual.</em>
              </>
            }
            copy="We take on a small number of engagements so senior people stay close to the work. Here is a candid read on where we help most."
          />
          <div className="fit-grid">
            <Reveal className="fit-card fit-card--yes">
              <span className="fit-k mono">We&rsquo;re a strong fit when…</span>
              <ul>
                {fitYes.map((item) => (
                  <li key={item}>
                    <span className="fit-mark" aria-hidden="true">
                      <Check size={14} strokeWidth={2.6} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="fit-card fit-card--no" delay={0.08}>
              <span className="fit-k mono">We&rsquo;re probably not the right fit when…</span>
              <ul>
                {fitNo.map((item) => (
                  <li key={item}>
                    <span className="fit-mark" aria-hidden="true">
                      <Minus size={14} strokeWidth={2.6} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Say hello"
        title={
          <>
            Sounds like a fit? <em>Let&rsquo;s talk.</em>
          </>
        }
        copy="Tell us what you're building or what your team does by hand today. If we can help, you'll get a clear plan for a first build. If we can't, we'll say so."
      />
    </>
  );
}
