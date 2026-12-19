import { useSEO } from '../lib/seo';
import { techCategories } from '../data/content';
import { services } from '../data/services';
import { PageHero } from '../components/sections/PageHero';
import { TechBento } from '../components/sections/TechBento';
import { CtaBand } from '../components/sections/CtaBand';
import { SectionHead, Topline } from '../components/ui/primitives';
import { Reveal } from '../components/motion/Reveal';
import { Icon } from '../components/ui/Icon';

const principles = [
  {
    icon: 'cpu',
    title: 'Pragmatic by design',
    detail:
      'We pick the right tool per layer — frontier models where they earn their place, proven frameworks for everything else — and keep models swappable so you are not locked in.',
  },
  {
    icon: 'layers',
    title: 'Boring where it counts',
    detail:
      'Postgres, queues and typed code for the paths that must not fail. AI for judgment and language — not for storing state or faking reliability.',
  },
  {
    icon: 'gauge',
    title: 'Observable by default',
    detail:
      'Logs, traces, evals, cost and latency metrics ship with every product and agent. When something misbehaves, you can see exactly where and why.',
  },
  {
    icon: 'shield',
    title: 'Yours to own',
    detail:
      'Deployed into your cloud account with infrastructure-as-code, CI/CD and documentation. No proprietary lock-in, no black boxes.',
  },
];

export default function Technology() {
  useSEO({
    title: 'Software, AI & Cloud Technology Stack',
    description:
      'Our pragmatic, cloud-native engineering stack: frontend, backend, AI and agents, automation, data, AWS infrastructure, CI/CD, security and observability.',
    path: '/technology',
  });

  const integrations = Array.from(new Set(services.flatMap((s) => s.integrations))).sort((a, b) =>
    a.localeCompare(b),
  );

  return (
    <>
      <PageHero
        index="04"
        kicker="Technology"
        title={['Modern stack.', <><em>No</em> black boxes.</>]}
        copy="We're deliberately pragmatic: modern frontend, battle-tested backend and cloud infrastructure, and AI where it earns its place. Everything is designed to run in your cloud, under your accounts, with observability across every step."
        aside={
          <dl className="page-aside-list">
            <div>
              <dt>Stack layers</dt>
              <dd>{String(techCategories.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Named integrations</dt>
              <dd>{String(integrations.length).padStart(2, '0')}</dd>
            </div>
          </dl>
        }
      />

      <section className="section stack-section" aria-labelledby="stack-title">
        <div className="wrap">
          <Topline left="Stack / Layer by layer" right="Model-agnostic · Cloud-native · Observable" />
          <SectionHead
            id="stack-title"
            eyebrow="The stack"
            title={
              <>
                Tools chosen for <em>longevity.</em>
              </>
            }
            copy="Eight layers, each doing one job well. We choose proven infrastructure, keep the architecture clear and avoid lock-in so your system ages well."
          />
          <TechBento />
        </div>
      </section>

      <section className="section section--bg2 principles-section" aria-labelledby="principles-title">
        <div className="wrap">
          <Topline left="Architecture / Principles" right="Four rules we don't bend" />
          <SectionHead
            id="principles-title"
            eyebrow="Architecture principles"
            title={
              <>
                Engineered to be <em>trusted.</em>
              </>
            }
            copy="The choices that matter most happen before any code is written. These guide every architecture decision we make."
          />
          <div className="principle-grid">
            {principles.map((p, i) => (
              <Reveal className="principle-card" key={p.title} delay={(i % 2) * 0.07}>
                <div className="principle-top">
                  <span className="principle-icon">
                    <Icon name={p.icon} size={22} />
                  </span>
                  <span className="principle-no mono">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section ecosystem-section" aria-labelledby="ecosystem-title">
        <div className="wrap">
          <Topline
            left="Ecosystem / Integrations"
            right={`${integrations.length} tools across ${services.length} service lines`}
          />
          <SectionHead
            id="ecosystem-title"
            eyebrow="Plugs into your stack"
            title={
              <>
                The tools you already run, <em>connected.</em>
              </>
            }
            copy="These are the platforms and systems named across our service lines. If yours speaks an API, webhook or database protocol, we can connect it."
          />
          <Reveal>
            <ul className="ecosystem-cloud" aria-label="Integrations and platforms we work with">
              {integrations.map((tool) => (
                <li className="eco-tag" key={tool}>
                  {tool}
                </li>
              ))}
            </ul>
          </Reveal>
          <p className="ecosystem-note">
            <span className="mono">Model-neutral</span> — the right model is chosen per task and reviewed as
            prices and capabilities change.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Architecture review"
        title={
          <>
            Curious how this fits <em>your</em> stack?
          </>
        }
        copy="Tell us what you run today. We'll sketch the architecture, name the risks and show you where AI or automation would plug in."
        secondary={{ label: 'See our services', to: '/services' }}
      />
    </>
  );
}
