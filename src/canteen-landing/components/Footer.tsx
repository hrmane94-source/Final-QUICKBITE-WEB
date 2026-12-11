import { DATA } from '../content';
import { Cta } from './Ui';

export default function Footer({ onOrderNow }: { onOrderNow: () => void }) {
  const d = DATA.footer;
  return (
    <footer data-block="footer" data-theme="tomato" className="hs-foot">
      <svg className="hs-foot-loops" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-60 220C140 40 420 60 420 240S140 460 220 620 620 760 700 560 520 240 760 160s420 140 320 360-60 420 220 380 260-300 120-460 60-360 260-320" />
        <path d="M180 960C120 760 300 640 440 720s120 260-40 280M1080 -40c-80 160 60 300 200 260s140-240 0-280" />
      </svg>
      <div className="hs-foot-top">
        <div>
          <h2 className="hs-foot-say hs-h-say">
            {d.say.map((l) => (
              <span key={l} className="hs-foot-say-mask">
                <span>{l}</span>
              </span>
            ))}
          </h2>
          <Cta text={d.cta} mod="hs-cta--light" onClick={onOrderNow} />
          <p className="hs-foot-mail hs-t-lead">
            <span>{d.hoursLabel}</span>
            <span>{d.hoursValue}</span>
          </p>
        </div>
        {d.cols.map((c) => (
          <div key={c.title} className="hs-foot-col hs-t-lead">
            <h3>{c.title}</h3>
            <ul>
              {c.links
                ? c.links.map(([t, h]) => (
                    <li key={h}>
                      <a className="hs-link" href={h}>
                        {t}
                      </a>
                    </li>
                  ))
                : c.rows?.map((r) => (
                    <li key={r[0]}>
                      {r.map((v) => (
                        <span key={v}>{v}</span>
                      ))}
                    </li>
                  ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="hs-foot-btm">
        <p className="hs-foot-legal hs-t-micro">
          {d.legal.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
        <p className="hs-foot-brand" aria-label={d.brand}>
          {[...d.brand].map((ch, i) =>
            ch === ' ' ? (
              <span key={i} className="hs-foot-letter hs-foot-letter--gap" aria-hidden="true" />
            ) : (
              <span key={i} className="hs-foot-letter" aria-hidden="true">
                {ch}
              </span>
            ),
          )}
        </p>
      </div>
    </footer>
  );
}
