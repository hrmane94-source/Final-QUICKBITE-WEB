import { vars } from '../util';
import { DATA, pad2 } from '../content';
import { Down, Star } from './Icons';
import { SecHead } from './Ui';

export default function Reviews() {
  const d = DATA.reviews;
  const n = d.items.length;
  return (
    <section data-block="reviews" className="hs-reviews" id="hs-reviews">
      <SecHead label={d.label} title={d.title} />
      <div className="hs-reviews-panel" data-theme="tomato">
        <ul className="hs-reviews-stats">
          {d.stats.map((s) => (
            <li key={s.label} className="hs-reviews-stat">
              <b>{s.value.toFixed(s.decimals) + s.suffix}</b>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <ul className="hs-reviews-stack" tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Student reviews">
          {d.items.map((r, i) => (
            <li key={r.name} className="hs-reviews-card" data-i={i}>
              <div>
                <div className="hs-reviews-top">
                  <span className="hs-reviews-stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((k) => (
                      <Star key={k} off={k > r.stars} />
                    ))}
                  </span>
                  <span className="hs-reviews-pie hs-t-micro">{r.item}</span>
                </div>
                <h3 className="hs-h-say" style={{ marginTop: 'clamp(calc(.875 * var(--u)),1.8vw,calc(1.5 * var(--u)))' }}>
                  {r.title}
                </h3>
              </div>
              <div className="hs-reviews-btm">
                <div className="hs-reviews-who">
                  <span className="hs-reviews-face" style={vars({ '--hs-face': r.face })} aria-hidden="true">
                    {r.name[0]}
                  </span>
                  <b className="hs-h-name">{r.name}</b>
                  <span className="hs-t-cap">{r.where}</span>
                </div>
                <p className="hs-t-lead">{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="hs-reviews-nav">
          <button className="hs-reviews-arrow" type="button" data-dir="1" aria-label="Next review">
            <Down style={{ transform: 'rotate(180deg)' }} />
          </button>
          <span className="hs-reviews-count hs-t-micro hs-num" aria-live="polite">
            01 / {pad2(n)}
          </span>
          <button className="hs-reviews-arrow" type="button" data-dir="-1" aria-label="Previous review">
            <Down />
          </button>
        </div>
        <span className="hs-reviews-cursor" aria-hidden="true">
          <Down />
        </span>
      </div>
    </section>
  );
}
