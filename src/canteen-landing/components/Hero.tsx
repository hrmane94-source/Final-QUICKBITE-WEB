import { vars } from '../util';
import { DATA } from '../content';
import { Bit, HeroStudentArt, ThaliArt } from './Icons';
import { Cta } from './Ui';

const pt = (x: number, y: number, k: number) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
let pour = '';
for (let k = 0; k <= 170; k++) {
  const t = k / 170;
  const u = t * Math.PI * 4.5 + 0.4;
  pour += pt(
    150 + Math.sin(u) * (64 + 44 * t) * (1 + 0.16 * Math.sin(u * 1.3 + 1)),
    40 + 384 * t - Math.cos(u * 2) * 8,
    k,
  );
}
let drizzle = '';
for (let k = 0; k <= 170; k++) {
  const t = k / 170;
  const u = t * Math.PI * 5;
  drizzle += pt(150 + Math.sin(u) * (112 - 62 * t) + 18 * t, 30 + 380 * t - Math.cos(u * 2) * 7, k);
}

export default function Hero({ onOrderNow }: { onOrderNow: () => void }) {
  const d = DATA.hero;
  return (
    <section data-block="hero" className="hs-hero" id="hs-hero">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id="hs-hero-rough" x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves={2} seed={7} result="wobble" />
            <feDisplacementMap in="SourceGraphic" in2="wobble" scale={11} xChannelSelector="R" yChannelSelector="G" result="shape" />
            <feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves={2} seed={3} result="grain" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  16 0 0 0 -11.4" result="specks" />
            <feComposite in="shape" in2="specks" operator="out" />
          </filter>
        </defs>
      </svg>

      <svg className="hs-hero-loop hs-hero-loop--l" viewBox="0 0 300 470" aria-hidden="true">
        <g filter="url(#hs-hero-rough)" transform="rotate(-24 150 235)">
          <path className="hs-hero-pour" pathLength="1" strokeWidth="41" d={pour} />
          <circle className="hs-hero-drop" cx="226" cy="6" r="13" />
        </g>
      </svg>
      <svg className="hs-hero-loop hs-hero-loop--r" viewBox="0 0 300 470" aria-hidden="true">
        <g filter="url(#hs-hero-rough)" transform="rotate(22 150 235)">
          <path className="hs-hero-pour" pathLength="1" strokeWidth="38" d={drizzle} />
          <circle className="hs-hero-drop" cx="212" cy="446" r="15" />
          <circle className="hs-hero-drop" cx="186" cy="474" r="8" />
        </g>
      </svg>

      {d.bits.map((b, i) => (
        <span
          key={i}
          className="hs-hero-bit"
          style={vars({
            left: b.x,
            top: b.y,
            '--hs-s': `calc(${b.s / 16} * var(--u))`,
            '--hs-a': `${b.a}deg`,
            '--hs-t': `${b.t}s`,
          })}
        >
          <Bit kind={b.k} />
        </span>
      ))}

      <div className="hs-hero-copy">
        <h1 className="hs-hero-title hs-h-hero">
          {d.title.map((l) => (
            <span key={l} className="hs-hero-line">
              {l}
            </span>
          ))}
        </h1>
        <p className="hs-hero-sub hs-t-lead">{d.sub}</p>
        <div className="hs-hero-cta-wrap">
          <Cta text={d.cta} mod="hs-cta--l" onClick={onOrderNow} />
        </div>
        <div className="hs-hero-pills">
          {d.pills.map((p) => (
            <span key={p.text} className="hs-hero-pill">
              <span className="hs-tag" style={vars({ '--hs-r': `${p.r}deg` })}>
                {p.text}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="hs-hero-globe" aria-hidden="true">
        <div className="hs-hero-spin">
          <div className="hs-hero-disc">
            <ThaliArt />
          </div>
        </div>
        <div className="hs-hero-rider">
          <HeroStudentArt />
        </div>
      </div>
    </section>
  );
}
