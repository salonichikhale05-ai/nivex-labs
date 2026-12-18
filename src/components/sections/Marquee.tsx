export function Marquee({
  items,
  reverse = false,
  tone = 'violet',
  className = '',
}: {
  items: string[];
  reverse?: boolean;
  tone?: 'violet' | 'lime' | 'plain';
  className?: string;
}) {
  return (
    <div
      className={`marquee marquee--${tone} ${reverse ? 'marquee--rev' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div className="marquee-group" key={dup}>
            {items.map((item, i) => (
              <span className="marquee-item" key={`${dup}-${i}`}>
                {item}
                <i className="marquee-star" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
