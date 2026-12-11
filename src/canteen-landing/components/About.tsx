import { Fragment } from 'react';
import { vars } from '../util';
import { DATA } from '../content';

export default function About() {
  const d = DATA.about;
  return (
    <section data-block="about" className="hs-about" id="hs-about">
      <div className="hs-about-pin">
        <p className="hs-label">{d.label}</p>
        <div className="hs-about-wrap">
          <h2 className="hs-sr-only">About ADCET Canteen</h2>
          <p className="hs-about-text hs-h-say" aria-label={d.text}>
            {d.text.split(' ').map((w, i) => (
              <Fragment key={i}>
                {i > 0 && ' '}
                <span aria-hidden="true">
                  {[...w].map((c, j) => (
                    <i key={j}>{c}</i>
                  ))}
                </span>
              </Fragment>
            ))}
          </p>
          {d.facts.map((f) => (
            <span key={f.text} className="hs-about-fact">
              <span className="hs-tag hs-tag--accent" style={vars({ '--hs-r': `${f.r}deg` })}>
                {f.text}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
