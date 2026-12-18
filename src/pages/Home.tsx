import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { heroPoints, siteConfig } from '../config/site';
import { services } from '../data/services';
import { Button, SectionHead, Topline } from '../components/ui/primitives';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/motion/Reveal';
import { Magnetic } from '../components/motion/interactions';
import { ThreadCanvas } from '../components/motion/ThreadCanvas';
import { SparkField } from '../components/motion/SparkField';
import { AgentCore } from '../components/scenes/AgentCore';
import { TraceCard } from '../components/scenes/TraceCard';
import { Marquee } from '../components/sections/Marquee';
import { AgentPipeline } from '../components/sections/AgentPipeline';
import { AgentCarousel } from '../components/sections/AgentCarousel';
import { UseCaseGrid } from '../components/sections/UseCaseGrid';
import { CtaBand } from '../components/sections/CtaBand';

const ribbon = [
  'Software Engineering',
  'AI Engineering',
  'AI Automation',
  'Web & Product',
  'UX/UI Design',
  'Cloud Architecture',
  'Data Engineering',
  'Strategy to production',
];

const pad = (n: number) => String(n).padStart(2, '0');

export default function Home() {
  useSEO({
    title: 'Software, AI & Automation Under One Roof',
    description: siteConfig.description,
    path: '/',
  });

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-glow hero-glow--a" />
          <div className="hero-glow hero-glow--b" />
          <div className="hero-grid grid-bg" />
        </div>
        <ThreadCanvas />
        <SparkField />

        <div className="hero-inner wrap wrap--wide">
          <div className="hero-copy">
            <span className="eyebrow" data-hero-in style={{ '--i': 0 } as CSSProperties}>
              Full-service agency · strategy, design &amp; engineering
            </span>
            <h1 id="hero-title" className="hero-title display">
              <span className="line">
                <span className="line-inner" style={{ '--i': 0 } as CSSProperties}>
                  Software, AI
                </span>
              </span>
              <span className="line">
                <span className="line-inner" style={{ '--i': 1 } as CSSProperties}>
                  &amp; <em>automation.</em>
                </span>
              </span>
            </h1>
            <p className="hero-lead lead" data-hero-in style={{ '--i': 1 } as CSSProperties}>
              Nivex Labs designs, builds and runs the websites, products, platforms and automations
              your business depends on. One accountable team, from the first sketch to production.
            </p>
            <div className="hero-actions" data-hero-in style={{ '--i': 2 } as CSSProperties}>
              <Magnetic>
                <Button to="/contact" size="lg" variant="primary">
                  Start a project
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Button>
              </Magnetic>
              <Button to="/services" size="lg" variant="outline">
                Explore capabilities
              </Button>
            </div>
            <ul className="hero-points" data-hero-in style={{ '--i': 3 } as CSSProperties}>
              {heroPoints.map((point) => (
                <li key={point}>
                  <span className="hero-check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.6} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-visual" data-hero-in style={{ '--i': 2 } as CSSProperties}>
            <div className="hero-visual-inner">
              <AgentCore />
              <TraceCard className="hero-trace" />
            </div>
          </div>
        </div>
      </section>

      <div className="marquees marquees--single" aria-hidden="true">
        <Marquee items={ribbon} tone="violet" />
      </div>

      <section className="section capabilities-section" aria-labelledby="capabilities-title">
        <div className="wrap">
          <Topline
            left="Capabilities / What we do"
            right={`${services.length} disciplines · one accountable team`}
          />
          <div className="cap-head">
            <SectionHead
              id="capabilities-title"
              eyebrow="Capabilities"
              title={
                <>
                  One team for the <em>whole</em> build.
                </>
              }
              copy="From the first interface to the backend, cloud and automations behind it — we cover the disciplines a modern product needs, without handing you between agencies."
            />
            <Reveal className="cap-head-link" delay={0.12}>
              <Link to="/services" className="link-arrow">
                Explore all services
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <ol className="cap-list">
            {services.map((service, i) => (
              <Reveal as="li" className="cap-item" key={service.slug} delay={(i % 4) * 0.05}>
                <Link to={`/services/${service.slug}`} className="cap-link">
                  <span className="cap-no mono">{pad(i + 1)}</span>
                  <span className="cap-icon" aria-hidden="true">
                    <Icon name={service.icon} size={21} />
                  </span>
                  <span className="cap-title">{service.title}</span>
                  <span className="cap-desc">{service.description}</span>
                  <span className="cap-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section usecases-section section--bg2" aria-labelledby="usecases-title">
        <div className="wrap">
          <Topline left="AI Automation / Proven use cases" right="Input → automated workflow → finished output" />
          <div className="usecases-head">
            <SectionHead
              id="usecases-title"
              eyebrow="AI automation in practice"
              title={
                <>
                  The flows we keep <em>mapping.</em>
                </>
              }
              copy="These are the automations we build most often. Each starts with a real input and ends with work finished — not another dashboard to check."
            />
            <Reveal className="usecases-head-link" delay={0.12}>
              <Link to="/services/ai-automation" className="link-arrow">
                Explore AI Automation
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <UseCaseGrid />
        </div>
      </section>

      <AgentCarousel />

      <AgentPipeline />

      <CtaBand
        eyebrow="Have something to build?"
        title={
          <>
            Bring us the <em>whole</em> problem.
          </>
        }
        copy="A new product, a stubborn workflow, a system that needs modernising — tell us where you're stuck and we'll map a path from idea to production."
        primary={{ label: 'Start a project', to: '/contact' }}
        secondary={{ label: 'Explore services', to: '/services' }}
      />
    </>
  );
}
