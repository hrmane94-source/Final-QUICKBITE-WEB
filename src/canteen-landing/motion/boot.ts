import { $, $$, gsap, isLive, mqHover, reduced, ScrollTrigger } from './env';
import { initHero } from './hero';
import { initAbout } from './about';
import { initMenu } from './menu';
import { initDelivery } from './delivery';
import { initReviews } from './reviews';
import { initOrder } from './order';
import { initRibbon } from './ribbon';
import { initConveyor } from './conveyor';
import { initFooter } from './footer';

const BLOCKS: Record<string, (root: HTMLElement) => () => void> = {
  hero: initHero,
  about: initAbout,
  menu: initMenu,
  delivery: initDelivery,
  reviews: initReviews,
  order: initOrder,
};

function initMagnets(rootEl: HTMLElement): () => void {
  if (!isLive() || !mqHover().matches) return () => {};
  const pulled = new WeakSet<HTMLElement>();
  const onPointerMove = (e: PointerEvent) => {
    const b = (e.target as Element).closest?.<HTMLElement>('.hs-cta');
    if (!b) return;
    const r = b.getBoundingClientRect();
    const x = +gsap.getProperty(b, 'x');
    const y = +gsap.getProperty(b, 'y');
    const cx = r.left + r.width / 2 - x;
    const cy = r.top + r.height / 2 - y;
    gsap.to(b, {
      x: (e.clientX - cx) * 0.22,
      y: (e.clientY - cy) * 0.3,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (!pulled.has(b)) {
      pulled.add(b);
      b.addEventListener(
        'pointerleave',
        () => {
          pulled.delete(b);
          gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.45)', overwrite: 'auto' });
        },
        { once: true },
      );
    }
  };
  rootEl.addEventListener('pointermove', onPointerMove);
  return () => {
    rootEl.removeEventListener('pointermove', onPointerMove);
  };
}

export function boot(rootEl: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];
  let relayoutT = 0;
  let ro: ResizeObserver | null = null;

  const ctx = gsap.context(() => {
    $$('.hs-page [data-block]', rootEl).forEach((el) => {
      const fn = BLOCKS[el.dataset.block!];
      if (fn) cleanups.push(fn(el));
    });
    const ribbonEl = $('[data-transition="ribbon"]', rootEl);
    if (ribbonEl) cleanups.push(initRibbon(ribbonEl));
    const convEl = $('[data-transition="conveyor"]', rootEl);
    if (convEl) cleanups.push(initConveyor(convEl));
    const footEl = $('.hs-foot', rootEl);
    if (footEl) cleanups.push(initFooter(footEl));
    cleanups.push(initMagnets(rootEl));
  }, rootEl);

  /* Smooth-scroll in-page footer/section links (#hs-...) via scrollIntoView without mutating location.hash */
  const onLinkClick = (e: MouseEvent) => {
    const a = (e.target as Element).closest('a[href^="#hs-"]');
    if (!a) return;
    const href = a.getAttribute('href')!;
    const target = rootEl.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  };
  rootEl.addEventListener('click', onLinkClick);

  const relayout = () => {
    window.clearTimeout(relayoutT);
    relayoutT = window.setTimeout(() => {
      ScrollTrigger.refresh();
      dispatchEvent(new Event('hs:route:measure'));
    }, 180);
  };

  addEventListener('hs:layout:change', relayout);
  addEventListener('resize', relayout);
  addEventListener('load', relayout);
  if (document.readyState === 'complete') relayout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);

  const pageEl = $('.hs-page', rootEl);
  if (window.ResizeObserver && pageEl) {
    let seenH = 0;
    ro = new ResizeObserver(() => {
      const h = pageEl.offsetHeight;
      if (h !== seenH) {
        seenH = h;
        relayout();
      }
    });
    ro.observe(pageEl);
  }

  return () => {
    window.clearTimeout(relayoutT);
    ro?.disconnect();
    rootEl.removeEventListener('click', onLinkClick);
    removeEventListener('hs:layout:change', relayout);
    removeEventListener('resize', relayout);
    removeEventListener('load', relayout);
    cleanups.forEach((fn) => fn());
    ctx.revert();
  };
}
