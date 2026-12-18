import type { CSSProperties, ReactNode } from 'react';

export function PageHero({
  index,
  kicker,
  title,
  copy,
  aside,
}: {
  index: string;
  kicker: string;
  title: ReactNode[];
  copy: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="page-hero-grid grid-bg" aria-hidden="true" />
      <div className="wrap wrap--wide">
        <div className="topline page-hero-top">
          <span>
            {index} / {kicker}
          </span>
          <span>Nivex Labs — software, AI &amp; automation</span>
        </div>
        <div className="page-hero-main">
          <div className="page-hero-copy">
            <span className="eyebrow" data-hero-in style={{ '--i': 0 } as CSSProperties}>
              {kicker}
            </span>
            <h1 className="page-title">
              {title.map((line, i) => (
                <span className="line" key={i}>
                  <span className="line-inner" style={{ '--i': i } as CSSProperties}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p className="lead" data-hero-in style={{ '--i': 1 } as CSSProperties}>
              {copy}
            </p>
          </div>
          {aside ? (
            <div className="page-hero-aside" data-hero-in style={{ '--i': 2 } as CSSProperties}>
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
