import { vars } from '../util';
import { DATA, money } from '../content';
import { FoodArt, Plus } from './Icons';
import { ChipButton, Cta, Lines, SecHead } from './Ui';

export default function Menu({ onOrderNow }: { onOrderNow: () => void }) {
  const d = DATA.menu;
  return (
    <section data-block="menu" className="hs-menu" id="hs-menu">
      <SecHead label={d.label} title={d.title} />
      <div className="hs-menu-filters" role="group" aria-label="Filter menu items">
        {d.filters.map((f, i) => (
          <ChipButton key={f} text={f} pressed={i === 0} filter={f} />
        ))}
      </div>
      <ul className="hs-menu-grid">
        {d.items.map((it, i) => (
          <li key={it.name} className="hs-menu-card" data-i={i}>
            <div className="hs-menu-tile" style={vars({ '--hs-tile': it.tile })}>
              <div className="hs-menu-tags">
                {it.tags
                  .filter((t) => t !== 'Veg')
                  .map((t) => (
                    <span key={t} className="hs-menu-tag" data-tag={t}>
                      {t}
                    </span>
                  ))}
              </div>
              <div className="hs-menu-pie" role="img" aria-label={it.name}>
                <FoodArt kind={it.art} />
              </div>
            </div>
            <div className="hs-menu-row">
              <span className="hs-menu-price hs-num">{money(it.price)}</span>
              <div className="hs-menu-info">
                <h3 className="hs-h-name">{it.name}</h3>
                <p className="hs-menu-desc hs-t-micro">{it.desc}</p>
              </div>
              <button
                className="hs-menu-add"
                type="button"
                aria-label={`Order ${it.name}`}
                onClick={onOrderNow}
              >
                <Plus />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="hs-menu-end">
        <h2 className="hs-menu-end-title hs-h-sec">
          <Lines lines={d.end.title} />
          {d.end.pills.map((p) => (
            <span key={p} className="hs-tag">
              {p}
            </span>
          ))}
        </h2>
        <Cta text={d.end.cta} mod="hs-cta--l" onClick={onOrderNow} />
      </div>
    </section>
  );
}
