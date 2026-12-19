import { useSEO } from '../lib/seo';
import { useCases } from '../data/content';
import { services } from '../data/services';
import { PageHero } from '../components/sections/PageHero';
import { UseCaseGrid } from '../components/sections/UseCaseGrid';
import { CtaBand } from '../components/sections/CtaBand';
import { SectionHead, Topline } from '../components/ui/primitives';
import { Reveal } from '../components/motion/Reveal';

const principles = [
  {
    title: 'Start from the real input',
    detail:
      'Resumes, invoices, tickets, leads or a system event — we map where the work actually starts and what finished looks like before choosing tools.',
  },
  {
    title: 'Put controls where risk lives',
    detail:
      'Approvals, thresholds, audit logs and escalation paths are designed into the flow, so people stay in command where it matters.',
  },
  {
    title: 'Prove the outcome',
    detail:
      'Every flow is measured against a baseline: hours returned, turnaround time, error rate and cost per run. If it does not move the number, we keep tuning.',
  },
];

export default function CaseStudies() {
  useSEO({
    title: 'AI Automation Case Studies',
    description:
      'Explore Nivex Labs automation case studies: AI recruitment, invoice processing, support triage and lead qualification — each mapped from real input to finished output.',
    path: '/case-studies',
  });

  return (
    <>
      <PageHero
        index="07"
        kicker="Case studies"
        title={[
          'Automation,',
          <>
            mapped <em>end to end.</em>
          </>,
        ]}
        copy={`${useCases.length} automation flows we build most often, each mapped from a real business input to finished work. See the steps, the controls and the output — then bring us the process that is slowing your team down.`}
        aside={
          <dl className="page-aside-list">
            <div>
              <dt>Flows mapped</dt>
              <dd>{String(useCases.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Service lines</dt>
              <dd>{String(services.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Human oversight</dt>
              <dd>Built in</dd>
            </div>
          </dl>
        }
      />

      <section className="section case-studies-section" aria-labelledby="case-studies-title">
        <div className="wrap">
          <Topline
            left="Case studies / Automation in practice"
            right="Input → automated workflow → finished output"
          />
          <div className="usecases-head">
            <SectionHead
              id="case-studies-title"
              eyebrow="Selected automation flows"
              title={
                <>
                  The flows we keep <em>mapping.</em>
                </>
              }
              copy="These are the automations we build most often. Each starts with a real input and ends with work finished — not another dashboard to check."
            />
          </div>
          <UseCaseGrid />
        </div>
      </section>

      <section className="section section--bg2 outcomes-section" aria-labelledby="automation-principles-title">
        <div className="wrap">
          <Topline left="How we map a flow" right="Baseline → controls → measured outcome" />
          <SectionHead
            id="automation-principles-title"
            eyebrow="Built for real operations"
            title={
              <>
                A flow you can <em>trust</em> — and measure.
              </>
            }
            copy="A useful automation is more than a chain of API calls. These three principles shape every workflow we design, build and hand over."
          />
          <div className="value-grid">
            {principles.map((principle, i) => (
              <Reveal className="value-card" key={principle.title} delay={i * 0.08}>
                <span className="value-no mono">{String(i + 1).padStart(2, '0')}</span>
                <h3>{principle.title}</h3>
                <p>{principle.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Map your workflow"
        title={
          <>
            Bring us the <em>manual</em> process.
          </>
        }
        copy="Tell us what comes in, what has to happen and what finished looks like. We will map the flow, flag the risks and show you what it would take to automate it properly."
        primary={{ label: 'Start a project', to: '/contact' }}
        secondary={{ label: 'Explore AI Automation', to: '/services/ai-automation' }}
      />
    </>
  );
}
