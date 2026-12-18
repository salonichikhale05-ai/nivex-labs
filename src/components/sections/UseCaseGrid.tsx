import { useCases } from '../../data/content';
import { Reveal } from '../motion/Reveal';

export function UseCaseGrid() {
  return (
    <div className="usecase-grid">
      {useCases.map((uc, i) => (
        <Reveal className="usecase-cell" key={uc.title} delay={(i % 2) * 0.08}>
          <article className="usecase-card">
            <div className="usecase-head">
              <span className="usecase-no mono">Flow {String(i + 1).padStart(2, '0')}</span>
              <h3>{uc.title}</h3>
            </div>
            <div className="usecase-flow">
              <div className="usecase-end usecase-end--in">
                <span className="mono">Input</span>
                <b>{uc.input}</b>
              </div>
              <ol className="usecase-steps">
                {uc.steps.map((s, si) => (
                  <li key={s}>
                    <span className="usecase-step-no">{String(si + 1).padStart(2, '0')}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <div className="usecase-end usecase-end--out">
                <span className="mono">Output</span>
                <b>{uc.output}</b>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
