import { useEffect, useRef, useState } from 'react';
import { DATA } from '../content';
import { layoutChanged } from '../motion/env';
import { Lines } from './Ui';
import { Logo } from './Icons';

export default function Faq() {
  const d = DATA.faq;
  const [open, setOpen] = useState(0);
  const [poke, setPoke] = useState(false);
  const pokeT = useRef(0);

  useEffect(() => {
    return () => {
      window.clearTimeout(pokeT.current);
    };
  }, []);

  const toggle = (i: number) => {
    setOpen((o) => (o === i ? -1 : i));
    setPoke(true);
    window.clearTimeout(pokeT.current);
    pokeT.current = window.setTimeout(() => setPoke(false), 520);
    window.setTimeout(layoutChanged, 500);
  };

  return (
    <section data-block="faq" className="hs-faq" id="hs-faq">
      <div className="hs-faq-side">
        <div>
          <p className="hs-label">{d.label}</p>
          <h2 className="hs-faq-title hs-h-sec">
            <Lines lines={d.title} />
          </h2>
        </div>
        <svg
          className={`hs-faq-art${poke ? ' hs-is-poke' : ''}`}
          viewBox="0 0 430 300"
          role="img"
          aria-label="A steaming canteen food tray with an arrow pointing at it"
        >
          <g stroke="#23120B" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
            {/* Tray base */}
            <path d="M46 210L86 154h258l40 56-16 40H62z" fill="#FFFBF0" />
            <path d="M62 250l-16-40h338l-16 40z" fill="#F6E7C3" />
            {/* Thali bowl */}
            <ellipse cx="152" cy="186" rx="54" ry="20" fill="#FFC93C" />
            <ellipse cx="152" cy="184" rx="40" ry="13" fill="#E8371E" />
            {/* Samosas */}
            <path d="M214 198l26-44 26 44z" fill="#FFC93C" />
            <path d="M242 204l22-38 22 38z" fill="#F6B428" />
            {/* Chai cup */}
            <path d="M294 146h38l-4 46h-30z" fill="#FFFBF0" />
            <ellipse cx="313" cy="146" rx="19" ry="6" fill="#C96F32" />
            {/* Steam lines */}
            <g fill="none">
              <path d="M138 144c-10-12 10-22 0-34" />
              <path d="M168 140c-10-12 10-22 0-34" />
              <path d="M312 126c-8-10 8-18 0-28" />
            </g>
            {/* Arrow that pokes on FAQ toggle */}
            <path className="hs-faq-arrow" d="M372 22l34 26-52 62 24 18-86 18 14-84 22 18z" fill="#E8371E" />
          </g>
        </svg>
      </div>
      <ul className="hs-faq-list">
        {d.items.map((f, i) => (
          <li key={f.q} className={`hs-faq-q${open === i ? ' hs-is-open' : ''}`}>
            <h3>
              <button
                className="hs-faq-qbtn"
                type="button"
                aria-expanded={open === i}
                aria-controls={`hs-faq-a-${i}`}
                id={`hs-faq-q-${i}`}
                onClick={() => toggle(i)}
              >
                {f.q}
              </button>
            </h3>
            <div className="hs-faq-a" id={`hs-faq-a-${i}`} role="region" aria-labelledby={`hs-faq-q-${i}`}>
              <div>
                <div className="hs-faq-reply">
                  <p>{f.a}</p>
                  <span className="hs-faq-me" aria-hidden="true">
                    <Logo />
                  </span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
