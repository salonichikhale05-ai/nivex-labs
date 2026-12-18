import { processSteps } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function ProcessList() {
  return (
    <ol className="process-list">
      {processSteps.map((p, i) => (
        <Reveal as="li" className="process-item" key={p.step} delay={(i % 4) * 0.06}>
          <div className="process-item-top">
            <span className="process-step">{p.step}</span>
            <span className="process-dot" aria-hidden="true" />
          </div>
          <h3>{p.title}</h3>
          <p>{p.detail}</p>
        </Reveal>
      ))}
    </ol>
  );
}
