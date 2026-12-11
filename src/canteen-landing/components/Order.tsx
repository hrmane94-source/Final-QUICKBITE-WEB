import { useState } from 'react';
import { DATA } from '../content';
import { Cta } from './Ui';

export default function Order({ onOrderNow }: { onOrderNow: () => void }) {
  const d = DATA.order;
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hover || pinned;

  return (
    <section data-block="order" className={`hs-order${open ? ' hs-is-open' : ''}`} id="hs-order">
      <div className="hs-order-panel" data-theme="yellow">
        <div className="hs-order-head">
          <h2 className="hs-h-hero" style={{ fontSize: 'clamp(calc(3.75 * var(--u)),10.5vw,calc(9.375 * var(--u)))' }}>
            {d.title}
          </h2>
          {d.pills.map((p) => (
            <span key={p} className="hs-tag">
              {p}
            </span>
          ))}
        </div>
        <p className="hs-order-lead hs-t-lead">{d.lead}</p>

        <div className="hs-order-stage">
          <div className="hs-order-scene">
            <button
              className="hs-order-door"
              type="button"
              aria-label="Open the canteen pickup door"
              aria-pressed={open}
              onClick={() => {
                setPinned((v) => !v);
                setHover(false);
              }}
            >
              <span className="hs-order-inside">
                <span>{d.doorSays}</span>
              </span>
              {/* Inline SVG Door Frame */}
              <svg className="hs-order-frame" viewBox="0 0 655 984" aria-hidden="true">
                <path
                  d="M40 944V64c0-22 18-40 40-40h495c22 0 40 18 40 40v880h-74V84H146v860H40z"
                  fill="#FFFBF0"
                  stroke="#23120B"
                  strokeWidth="18"
                  strokeLinejoin="round"
                />
                <rect x="20" y="936" width="615" height="32" rx="10" fill="#23120B" />
              </svg>
              {/* Inline SVG Swinging Door Leaf */}
              <svg className="hs-order-leaf" viewBox="0 0 396 795" preserveAspectRatio="none" aria-hidden="true">
                <rect x="6" y="6" width="384" height="783" rx="6" fill="#E8371E" stroke="#23120B" strokeWidth="14" />
                <rect x="48" y="54" width="300" height="270" rx="16" fill="#FFC93C" stroke="#23120B" strokeWidth="12" />
                <rect x="48" y="388" width="300" height="310" rx="16" fill="#D52C15" stroke="#23120B" strokeWidth="12" />
                <circle cx="332" cy="400" r="22" fill="#FFFBF0" stroke="#23120B" strokeWidth="10" />
              </svg>
            </button>
          </div>
          <div className="hs-order-cta-wrap">
            <Cta
              text={d.cta}
              mod="hs-cta--l"
              onClick={onOrderNow}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHover(true);
              }}
              onPointerLeave={() => setHover(false)}
              onFocus={() => setHover(true)}
              onBlur={() => setHover(false)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
