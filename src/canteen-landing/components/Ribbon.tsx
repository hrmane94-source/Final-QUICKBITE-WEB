import { RIBBON_WORDS } from '../util';

export default function Ribbon() {
  return (
    <div data-transition="ribbon" className="hs-ribbon">
      <svg className="hs-ribbon-svg" viewBox="0 0 1440 400" aria-hidden="true">
        <path className="hs-ribbon-under" d="M-140 372C260 258 760 120 1580 176V460H-140Z" />
        <path id="hs-ribbon-path" className="hs-ribbon-band" d="M-140 372C260 258 760 120 1580 176" />
        <text className="hs-ribbon-text" dy="22">
          <textPath href="#hs-ribbon-path" startOffset="0">
            {RIBBON_WORDS.repeat(4)}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
