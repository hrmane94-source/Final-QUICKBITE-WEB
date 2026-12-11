import { clockText, vars } from '../util';
import { DATA } from '../content';
import { Courier, StepIconArt } from './Icons';
import { SecHead } from './Ui';

export default function Delivery() {
  const d = DATA.delivery;
  return (
    <section data-block="delivery" className="hs-delivery" id="hs-delivery">
      <SecHead label={d.label} title={d.title} />
      <div className="hs-delivery-stage">
        <svg className="hs-delivery-line" aria-hidden="true">
          <path />
        </svg>
        <ol>
          {d.steps.map((s) => (
            <li key={s.a} className="hs-delivery-step" style={vars({ '--hs-x': s.x, '--hs-pad': s.pad })}>
              <h3 className="hs-delivery-name hs-h-step">
                <span>{s.a}</span>
                <span className="hs-delivery-icon">
                  <StepIconArt kind={s.icon} />
                </span>
                <span>{s.b}</span>
              </h3>
              <p className="hs-delivery-bubble">{s.text}</p>
            </li>
          ))}
        </ol>
        <span className="hs-delivery-end hs-tag">{d.end}</span>
        <div className="hs-delivery-rider" aria-hidden="true">
          <Courier />
        </div>
      </div>
      <p className="hs-delivery-clock" role="timer" aria-label="Order pickup countdown">
        <b>{clockText(d.minutes * 60)}</b>
        <span>{d.steps[0].status}</span>
      </p>
    </section>
  );
}
