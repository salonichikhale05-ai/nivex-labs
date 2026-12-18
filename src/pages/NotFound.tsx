import { ArrowUpRight } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { Button } from '../components/ui/primitives';
import { OrbitRings } from '../components/ui/Logo';

export default function NotFound() {
  useSEO({
    title: 'Page not found',
    description: 'The page you were looking for could not be found.',
    path: '/404',
  });

  return (
    <section className="notfound">
      <div className="notfound-bg" aria-hidden="true">
        <div className="notfound-glow" />
        <div className="grid-bg notfound-grid" />
      </div>
      <div className="wrap wrap--narrow notfound-inner">
        <div className="notfound-fig" aria-hidden="true">
          <OrbitRings className="notfound-rings" />
          <span>404</span>
        </div>
        <span className="eyebrow">Lost the thread</span>
        <h1>
          This page took an <em>unscheduled</em> break.
        </h1>
        <p className="lead">
          The link may be broken, or the page may have moved. Let&rsquo;s get you back to something
          useful.
        </p>
        <div className="hero-actions">
          <Button to="/" size="lg" variant="primary">
            Back to home
            <ArrowUpRight size={17} aria-hidden="true" />
          </Button>
          <Button to="/services" size="lg" variant="outline">
            Explore services
          </Button>
        </div>
      </div>
    </section>
  );
}
