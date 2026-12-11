import { Fragment } from 'react';
import type { Link } from '../content';
import { Arrow, Scribble } from './Icons';

export const Lines = ({ lines }: { lines: string[] }) => (
  <>
    {lines.map((l, i) => (
      <Fragment key={i}>
        {i > 0 && <br />}
        {l}
      </Fragment>
    ))}
  </>
);

export const Cta = ({
  text,
  href,
  onClick,
  mod = '',
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
}: {
  text: string;
  href?: string;
  onClick?: () => void;
  mod?: string;
  onPointerEnter?: (e: React.PointerEvent<HTMLElement>) => void;
  onPointerLeave?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
}) => {
  if (onClick || !href) {
    return (
      <button
        type="button"
        className={`hs-cta ${mod}`}
        onClick={onClick}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <span>{text}</span>
        <span className="hs-cta-dot">
          <Arrow />
        </span>
      </button>
    );
  }
  return (
    <a
      className={`hs-cta ${mod}`}
      href={href}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <span>{text}</span>
      <span className="hs-cta-dot">
        <Arrow />
      </span>
    </a>
  );
};

export const ChipLink = ({ text, href }: { text: string; href: string }) => (
  <a className="hs-chip" href={href}>
    <Scribble />
    <span>{text}</span>
  </a>
);

export const ChipButton = ({
  text,
  pressed,
  filter,
}: {
  text: string;
  pressed: boolean;
  filter: string;
}) => (
  <button type="button" className="hs-chip" aria-pressed={pressed} data-filter={filter}>
    <Scribble />
    <span>{text}</span>
  </button>
);

export const SecHead = ({ label, title }: { label: string; title: string[] }) => (
  <div className="hs-sec-head">
    <p className="hs-label">{label}</p>
    <h2 className="hs-h-sec">
      <Lines lines={title} />
    </h2>
  </div>
);

export type { Link };
