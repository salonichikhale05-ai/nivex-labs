import { useSEO } from '../lib/seo';
import { solutions } from '../data/content';
import { services } from '../data/services';
import { PageHero } from '../components/sections/PageHero';
import { SolutionsExplorer } from '../components/sections/SolutionsExplorer';
import { CtaBand } from '../components/sections/CtaBand';
import { SectionHead, Topline } from '../components/ui/primitives';
import { Reveal } from '../components/motion/Reveal';

const outcomeCards = [
  {
    title: 'Measure before we move',
    detail:
      'We agree on the baseline — hours, turnaround, error rate, cost per run — so the outcome is provable, not a vibe.',
  },
  {
    title: 'Ship inside your stack',
    detail:
      'The system runs in your cloud, with your accounts, your permissions and your logging from the first run.',
  },
  {
    title: 'Hand over the keys',
    detail:
      'Code, docs and runbooks are yours. We stay for tuning, evals and new use cases for as long as they are useful.',
  },
];

export default function Solutions() {
  useSEO({
    title: 'AI & Software Solutions by Business Problem',
    description:
      'Software and AI solutions shaped around business problems: launch a product, modernise a platform, automate manual work, add AI to your software and put your data to work.',
    path: '/solutions',
  });

  return (
    <>
      <PageHero
        index="02"
        kicker="Solutions"
        title={['Start with the problem.', <><em>Leave</em> with a system.</>]}
        copy="Most technology conversations start with a tool. Ours start with where work gets stuck. Here are the problems teams bring us most — and what changes once they're solved."
        aside={
          <dl className="page-aside-list">
            <div>
              <dt>Problems mapped</dt>
              <dd>{String(solutions.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Service lines</dt>
              <dd>{String(services.length).padStart(2, '0')}</dd>
            </div>
          </dl>
        }
      />

      <section className="section solutions-section" aria-labelledby="solutions-title">
        <div className="wrap">
          <Topline left="Solutions / Problem → outcome" right="Auto-advances until you choose" />
          <SectionHead
            id="solutions-title"
            eyebrow="Choose a problem"
            title={
              <>
                What&rsquo;s costing you <em>time?</em>
              </>
            }
            copy="Pick a problem to see what it looks like before, what it looks like after, and which service lines do the work. It cycles on its own — select any row to take over."
          />
          <SolutionsExplorer />
        </div>
      </section>

      <section className="section section--bg2 outcomes-section" aria-labelledby="outcomes-title">
        <div className="wrap">
          <Topline left="How outcomes stick" right="Baseline → production → ownership" />
          <SectionHead
            id="outcomes-title"
            eyebrow="Built to last"
            title={
              <>
                A result you can <em>prove</em> — and own.
              </>
            }
            copy="Any agency can show a demo. We structure every engagement so the outcome survives contact with real operations."
          />
          <div className="value-grid">
            {outcomeCards.map((card, i) => (
              <Reveal className="value-card" key={card.title} delay={i * 0.08}>
                <span className="value-no mono">{String(i + 1).padStart(2, '0')}</span>
                <h3>{card.title}</h3>
                <p>{card.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your turn"
        title={
          <>
            What&rsquo;s the process <em>eating</em> your week?
          </>
        }
        copy="Bring it to a 30-minute call. We'll ask about the steps, the volume and the failure points — and tell you what it would take to build or automate it properly."
        secondary={{ label: 'Browse services', to: '/services' }}
      />
    </>
  );
}
