import type { CSSProperties, JSX } from 'react';
import type { BitKind, FoodArtKind, StepIcon } from '../content';

export const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
  </svg>
);

export const Down = ({ style }: { style?: CSSProperties }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>
    <path d="M8 2.5v11M3.5 9l4.5 4.5L12.5 9" />
  </svg>
);

export const Plus = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M7 1.5v11M1.5 7h11" />
  </svg>
);

export const Star = ({ off }: { off?: boolean }) => (
  <svg className={off ? 'hs-is-off' : undefined} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
  </svg>
);

export const Scribble = () => (
  <svg viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
    <path pathLength="1" d="M-8 3L108 1L-8 11L108 11L-8 21L108 21L-8 31L108 30" />
  </svg>
);

export const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <circle cx="16" cy="16" r="12" fill="#FFF4DA" stroke="#23120B" strokeWidth="2.2" />
    <circle cx="16" cy="12" r="3.5" fill="#E8371E" />
    <circle cx="11.5" cy="19.5" r="3" fill="#FFC93C" />
    <circle cx="20.5" cy="19.5" r="3" fill="#1E8E4E" />
  </svg>
);

/* Step icons for How It Works */
const TrayStep = () => (
  <svg viewBox="0 0 70 70" aria-hidden="true">
    <g stroke="#23120B" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
      <rect x="8" y="38" width="54" height="16" rx="6" fill="#FFC93C" />
      <circle cx="25" cy="28" r="10" fill="#FFFBF0" />
      <path d="M38 38l11-19 11 19z" fill="#E8371E" />
    </g>
  </svg>
);

const UpiStep = () => (
  <svg viewBox="0 0 70 70" aria-hidden="true">
    <g stroke="#23120B" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
      <rect x="17" y="8" width="36" height="54" rx="8" fill="#FFFBF0" />
      <circle cx="35" cy="34" r="12" fill="#1E8E4E" />
      <path d="M29 34l4 4 8-8" fill="none" stroke="#FFF4DA" strokeWidth="3.4" />
    </g>
  </svg>
);

const FlameStep = () => (
  <svg viewBox="0 0 70 70" aria-hidden="true">
    <g stroke="#23120B" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M35 6c2 12 19 18 19 36a19 19 0 0 1-38 0c0-9 6-13 7-21 6 3 9 7 9 13 3-8 4-17 3-28z" fill="#E8371E" />
      <path d="M35 34c1 6 9 9 9 16a9 9 0 0 1-18 0c0-4 3-6 4-9 2 1 4 3 4 5 1-3 1-8 1-12z" fill="#FFC93C" />
    </g>
  </svg>
);

const BellStep = () => (
  <svg viewBox="0 0 70 70" aria-hidden="true">
    <g stroke="#23120B" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M15 48V33a20 20 0 0 1 40 0v15l6 6H9z" fill="#FFC93C" />
      <path d="M28 58a7 7 0 0 0 14 0z" fill="#E8371E" />
      <path d="M35 6v7" fill="none" />
      <path d="M60 16l4-4M10 16l-4-4" fill="none" stroke="#E8371E" />
    </g>
  </svg>
);

const STEPS: Record<StepIcon, () => JSX.Element> = {
  tray: TrayStep,
  upi: UpiStep,
  flame: FlameStep,
  bell: BellStep,
};
export const StepIconArt = ({ kind }: { kind: StepIcon }) => {
  const C = STEPS[kind];
  return <C />;
};

/* Floating hero bits */
const SamosaBit = () => (
  <svg viewBox="0 0 60 60" aria-hidden="true">
    <path d="M6 50L30 8l24 42z" fill="#FFC93C" stroke="#23120B" strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M18 40c8-6 16-6 24 0" fill="none" stroke="#23120B" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

const ChaiBit = () => (
  <svg viewBox="0 0 60 60" aria-hidden="true">
    <path d="M12 18h30l-3 32a5 5 0 0 1-5 4H20a5 5 0 0 1-5-4z" fill="#FFFBF0" stroke="#23120B" strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M14 26h26l-1.5 14h-23z" fill="#E8371E" opacity=".85" />
    <path d="M42 24h5a6 6 0 0 1 0 14h-6" fill="none" stroke="#23120B" strokeWidth="3.4" strokeLinecap="round" />
  </svg>
);

const FriesBit = () => (
  <svg viewBox="0 0 60 60" aria-hidden="true">
    <g fill="#FFC93C" stroke="#23120B" strokeWidth="2.6" strokeLinejoin="round">
      <rect x="14" y="6" width="8" height="30" rx="2" transform="rotate(-10 18 20)" />
      <rect x="24" y="4" width="8" height="32" rx="2" />
      <rect x="34" y="6" width="8" height="30" rx="2" transform="rotate(10 38 20)" />
    </g>
    <path d="M10 32h40l-5 24H15z" fill="#E8371E" stroke="#23120B" strokeWidth="3.4" strokeLinejoin="round" />
  </svg>
);

const CoinBit = () => (
  <svg viewBox="0 0 60 60" aria-hidden="true">
    <circle cx="30" cy="30" r="26" fill="#FFC93C" stroke="#23120B" strokeWidth="3.4" />
    <text x="30" y="40" textAnchor="middle" fontSize="28" fontWeight="800" fill="#23120B" fontFamily="Geist, sans-serif">
      ₹
    </text>
  </svg>
);

const LeafBit = () => (
  <svg viewBox="0 0 60 60" aria-hidden="true">
    <path d="M8 52C4 26 20 8 52 6c2 28-14 46-44 46z" fill="#1E8E4E" />
    <path d="M12 48C22 34 34 22 48 12" fill="none" stroke="#FFF4DA" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
  </svg>
);

const BITS: Record<BitKind, () => JSX.Element> = {
  samosa: SamosaBit,
  chai: ChaiBit,
  fries: FriesBit,
  coin: CoinBit,
  leaf: LeafBit,
};
export const Bit = ({ kind }: { kind: BitKind }) => {
  const C = BITS[kind];
  return <C />;
};

/* Hero giant thali & rider */
export const ThaliArt = () => (
  <svg viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="196" fill="#D9D2C5" stroke="#23120B" strokeWidth="6" />
    <circle cx="200" cy="200" r="168" fill="#F3EEE3" stroke="#23120B" strokeWidth="4" />
    <circle cx="200" cy="130" r="52" fill="#FFFBF0" stroke="#23120B" strokeWidth="5" />
    <circle cx="140" cy="236" r="46" fill="#FFC93C" stroke="#23120B" strokeWidth="5" />
    <circle cx="140" cy="236" r="30" fill="none" stroke="#23120B" strokeWidth="3" strokeDasharray="6 8" />
    <circle cx="262" cy="236" r="38" fill="#E8371E" stroke="#23120B" strokeWidth="5" />
    <circle cx="262" cy="236" r="24" fill="#FFC93C" opacity=".55" />
    <circle cx="200" cy="306" r="34" fill="#1E8E4E" stroke="#23120B" strokeWidth="5" />
    <circle cx="316" cy="150" r="24" fill="#8A4B22" stroke="#23120B" strokeWidth="5" />
  </svg>
);

export const HeroStudentArt = () => (
  <svg viewBox="0 0 120 150" aria-hidden="true">
    <g stroke="#23120B" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <rect x="22" y="56" width="26" height="46" rx="8" fill="#1E8E4E" />
      <path d="M40 54h42a10 10 0 0 1 10 10v50H30V64a10 10 0 0 1 10-10z" fill="#E8371E" />
      <circle cx="62" cy="34" r="20" fill="#F6D3A8" />
      <path d="M42 30c4-16 32-18 40 0z" fill="#23120B" />
      <rect x="70" y="86" width="44" height="10" rx="5" fill="#FFFBF0" />
      <path d="M78 86a12 8 0 0 1 24 0z" fill="#FFC93C" />
      <rect x="40" y="114" width="14" height="30" rx="6" fill="#23120B" />
      <rect x="68" y="114" width="14" height="30" rx="6" fill="#23120B" />
    </g>
  </svg>
);

/* Menu & Conveyor inline SVG food art tiles */
const SamosaPlateArt = () => (
  <svg viewBox="0 0 220 220" aria-hidden="true">
    <circle cx="110" cy="112" r="88" fill="#FFFBF0" stroke="#23120B" strokeWidth="6" />
    <circle cx="110" cy="112" r="70" fill="none" stroke="#23120B" strokeWidth="3" strokeDasharray="8 10" />
    <path d="M56 142L96 66l40 76z" fill="#FFC93C" stroke="#23120B" strokeWidth="6" strokeLinejoin="round" />
    <path d="M98 152l38-72 40 72z" fill="#F6B428" stroke="#23120B" strokeWidth="6" strokeLinejoin="round" />
    <circle cx="78" cy="158" r="18" fill="#1E8E4E" stroke="#23120B" strokeWidth="5" />
    <circle cx="148" cy="70" r="14" fill="#E8371E" stroke="#23120B" strokeWidth="5" />
  </svg>
);

const MasalaChaiArt = () => (
  <svg viewBox="0 0 220 220" aria-hidden="true">
    <ellipse cx="110" cy="170" rx="68" ry="18" fill="#F6E7C3" stroke="#23120B" strokeWidth="6" />
    <path d="M68 72h72l-8 88a12 12 0 0 1-12 10H88a12 12 0 0 1-12-10z" fill="#FFFBF0" stroke="#23120B" strokeWidth="6" strokeLinejoin="round" />
    <path d="M74 96h60l-5 54H79z" fill="#C96F32" />
    <path d="M140 88h18a16 16 0 0 1 0 34h-21" fill="none" stroke="#23120B" strokeWidth="6" strokeLinecap="round" />
    <path d="M88 50c-8-10 8-18 0-28M112 46c-8-10 8-18 0-28" fill="none" stroke="#FFF4DA" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const FriesPlateArt = () => (
  <svg viewBox="0 0 220 220" aria-hidden="true">
    <g fill="#FFC93C" stroke="#23120B" strokeWidth="5.5" strokeLinejoin="round">
      <rect x="64" y="34" width="18" height="84" rx="5" transform="rotate(-12 73 76)" />
      <rect x="88" y="26" width="18" height="90" rx="5" transform="rotate(-3 97 71)" />
      <rect x="112" y="28" width="18" height="88" rx="5" transform="rotate(4 121 72)" />
      <rect x="136" y="38" width="18" height="80" rx="5" transform="rotate(13 145 78)" />
    </g>
    <path d="M56 102h108l-14 82H70z" fill="#E8371E" stroke="#23120B" strokeWidth="6" strokeLinejoin="round" />
    <circle cx="110" cy="144" r="18" fill="#FFFBF0" stroke="#23120B" strokeWidth="5" />
    <path d="M104 144l4 4 9-9" fill="none" stroke="#1E8E4E" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PaneerRollArt = () => (
  <svg viewBox="0 0 220 220" aria-hidden="true">
    <g transform="rotate(-24 110 110)">
      <rect x="34" y="76" width="152" height="68" rx="34" fill="#F6E7C3" stroke="#23120B" strokeWidth="6" />
      <path d="M74 76c14 22 14 46 0 68M114 76c14 22 14 46 0 68" fill="none" stroke="#8A4B22" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="112" y="76" width="60" height="68" rx="10" fill="#E8371E" stroke="#23120B" strokeWidth="6" />
      <circle cx="52" cy="100" r="11" fill="#1E8E4E" stroke="#23120B" strokeWidth="4" />
      <circle cx="52" cy="122" r="10" fill="#FFC93C" stroke="#23120B" strokeWidth="4" />
    </g>
  </svg>
);

const ColdCoffeeArt = () => (
  <svg viewBox="0 0 220 220" aria-hidden="true">
    <path d="M126 24l18-10 6 12-16 14" fill="none" stroke="#E8371E" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M72 64h76l-10 118a10 10 0 0 1-10 9H92a10 10 0 0 1-10-9z" fill="#FFFBF0" stroke="#23120B" strokeWidth="6" strokeLinejoin="round" />
    <path d="M76 92h68l-7 86H83z" fill="#8A4B22" />
    <ellipse cx="110" cy="72" rx="44" ry="14" fill="#FFF4DA" stroke="#23120B" strokeWidth="6" />
    <rect x="92" y="106" width="16" height="16" rx="3" fill="#FFFBF0" opacity=".85" transform="rotate(14 100 114)" />
    <rect x="114" y="124" width="16" height="16" rx="3" fill="#FFFBF0" opacity=".85" transform="rotate(-10 122 132)" />
  </svg>
);

const FOOD_ARTS: Record<FoodArtKind, () => JSX.Element> = {
  thali: ThaliArt,
  samosa: SamosaPlateArt,
  chai: MasalaChaiArt,
  fries: FriesPlateArt,
  roll: PaneerRollArt,
  coffee: ColdCoffeeArt,
};

export const FoodArt = ({ kind }: { kind: FoodArtKind }) => {
  const C = FOOD_ARTS[kind];
  return <C />;
};

/* Top-down tray-carrying student SVG, nose pointing right so it rotates along the line */
export const Courier = () => (
  <svg viewBox="0 0 140 80" aria-hidden="true">
    {/* Backpack */}
    <rect x="14" y="18" width="24" height="44" rx="9" fill="#1E8E4E" stroke="#23120B" strokeWidth="3.2" />
    {/* Arms reaching forward */}
    <path d="M58 20l34 6M58 60l34-6" stroke="#23120B" strokeWidth="11" strokeLinecap="round" />
    <path d="M58 20l34 6M58 60l34-6" stroke="#E8371E" strokeWidth="6" strokeLinecap="round" />
    {/* Shoulders / Jersey */}
    <ellipse cx="52" cy="40" rx="18" ry="24" fill="#E8371E" stroke="#23120B" strokeWidth="3.2" />
    {/* Tray carried in front (right) */}
    <rect x="86" y="16" width="44" height="48" rx="8" fill="#FFFBF0" stroke="#23120B" strokeWidth="3.2" />
    <circle cx="106" cy="31" r="9" fill="#FFC93C" stroke="#23120B" strokeWidth="2.4" />
    <circle cx="111" cy="50" r="8" fill="#1E8E4E" stroke="#23120B" strokeWidth="2.4" />
    {/* Head & Cap */}
    <circle cx="56" cy="40" r="14" fill="#23120B" />
    <path d="M62 32l12 8-12 8z" fill="#FFC93C" stroke="#23120B" strokeWidth="2.4" strokeLinejoin="round" />
  </svg>
);
