import { ArrowUpRight } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { siteConfig } from '../config/site';
import { PageHero } from '../components/sections/PageHero';
import { ContactForm } from '../components/sections/ContactForm';
import { Reveal } from '../components/motion/Reveal';

const nextSteps = [
  {
    title: 'We read it properly',
    detail: 'A founder or senior engineer reads your note — not a sales sequencer.',
  },
  {
    title: '30-minute discovery call',
    detail:
      'We ask about the users, goals, workflow, current tools and what happens when things go wrong.',
  },
  {
    title: 'A clear next step',
    detail:
      'If there is a fit, you get a scope and a plan for a first build or discovery. If not, we will tell you.',
  },
];

export default function Contact() {
  useSEO({
    title: 'Contact Our Software & AI Agency',
    description:
      'Tell Nivex Labs what you want to build, fix or automate. Share the project, workflow, tools and constraints — we usually reply within two business days.',
    path: '/contact',
  });

  return (
    <>
      <PageHero
        index="06"
        kicker="Contact"
        title={['Tell us what you want', <>to <em>build.</em></>]}
        copy="Share the product, platform or process on your mind. We'll reply with next steps — or a straight answer if we're not the right fit."
      />

      <section className="section contact-section" aria-labelledby="contact-next-title">
        <div className="wrap">
          <div className="contact-grid">
            <div className="contact-info">
              <Reveal>
                <span className="eyebrow">What happens next</span>
                <h2 id="contact-next-title" className="contact-next-title">
                  From your note to a <em>plan.</em>
                </h2>
                <ol className="next-steps">
                  {nextSteps.map((step, i) => (
                    <li key={step.title}>
                      <span className="next-no mono">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal className="contact-direct" delay={0.1}>
                <span className="mono contact-direct-k">Prefer email?</span>
                <a className="contact-mail" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <div className="contact-socials">
                  <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
                <p className="contact-small">
                  We usually reply within two business days. No newsletters, no list — just an answer.
                </p>
              </Reveal>
            </div>

            <Reveal className="contact-form-wrap" variant="right" delay={0.08}>
              <div className="contact-card">
                <div className="contact-card-head">
                  <span className="eyebrow">Project brief</span>
                  <h2>Start the conversation</h2>
                  <p>
                    A few lines are enough. Fields marked <span aria-hidden="true">*</span> are required.
                  </p>
                </div>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
