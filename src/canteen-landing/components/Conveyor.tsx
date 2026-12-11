import { vars } from '../util';
import { DATA } from '../content';
import { FoodArt } from './Icons';

export default function Conveyor() {
  return (
    <div data-transition="conveyor" className="hs-conveyor">
      <div className="hs-conv-track">
        {DATA.conveyor.map((t, i) => (
          <div
            key={i}
            className="hs-conv-tile"
            style={vars({ '--hs-tile': t.tile, '--hs-tile-ink': t.ink })}
          >
            {t.food ? (
              <div className="hs-conv-art" role="img" aria-label={t.alt}>
                <FoodArt kind={t.food} />
              </div>
            ) : (
              <>
                <span className="hs-conv-big">{t.big}</span>
                <span className="hs-conv-note hs-t-micro">
                  <span>{t.note?.[0]}</span>
                  <span>{t.note?.[1]}</span>
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
