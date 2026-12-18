import { techCategories } from '../../data/content';
import { Icon } from '../ui/Icon';
import { Reveal } from '../motion/Reveal';

const icons = ['cpu', 'bot', 'plug', 'database', 'workflow', 'layers', 'cloud', 'network'];

export function TechBento() {
  return (
    <div className="tech-grid">
      {techCategories.map((cat, i) => (
        <Reveal key={cat.title} className="tech-cell" delay={(i % 3) * 0.07}>
          <article className="tech-card" data-tone={i % 3}>
            <span className="tech-glow" aria-hidden="true" />
            <div className="tech-head">
              <span className="tech-icon">
                <Icon name={icons[i % icons.length]} size={19} />
              </span>
              <span className="tech-idx mono">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="tech-body">
              <span className="tech-note mono">{cat.note}</span>
              <h3>{cat.title}</h3>
            </div>
            <ul className="tech-items" aria-label={`${cat.title} tools`}>
              {cat.items.map((item) => (
                <li className="tag" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
