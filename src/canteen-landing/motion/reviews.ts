import { DATA, pad2 } from '../content';
import { $, $$, gsap, isLive, mqHover, ScrollTrigger } from './env';

export function initReviews(root: HTMLElement): () => void {
  const live = isLive();
  const d = DATA.reviews;
  const n = d.items.length;
  const panel = $('.hs-reviews-panel', root);
  const stack = $('.hs-reviews-stack', root);
  const cards = $$('.hs-reviews-card', stack);
  const count = $('.hs-reviews-count', root);
  const arrows = $$('.hs-reviews-arrow', root);

  const turns = [-7.5, 6.8, -5.5, 8.2, -8.5, 6.2];
  const rest = (i: number) => turns[i % turns.length];
  let cur = 0;
  let busy = false;
  let queued = 0;

  const depth = (i: number) => (i - cur + n) % n;
  const turn = (card: HTMLElement, deg: number) => {
    if (live) gsap.set(card, { rotation: deg, yPercent: 0 });
    else card.style.setProperty('--hs-rot', deg + 'deg');
  };
  const restack = () => {
    cards.forEach((c, i) => {
      c.style.zIndex = String(n - depth(i));
      c.setAttribute('aria-hidden', String(i !== cur));
      if (!live) turn(c, i === cur ? 0 : rest(i));
    });
    count.textContent = `${pad2(cur + 1)} / ${pad2(n)}`;
  };
  cards.forEach((c, i) => turn(c, i === cur ? 0 : rest(i)));
  restack();

  const settle = () => {
    restack();
    busy = false;
    if (queued) {
      const q = queued;
      queued = 0;
      go(q);
    }
  };

  const next = () => {
    const from = cur;
    const to = (cur + 1) % n;
    const out = cards[from];
    if (!live) {
      cur = to;
      restack();
      return;
    }
    busy = true;
    gsap.to(cards[to], { rotation: 0, duration: 0.35, ease: 'power2.out', overwrite: true });
    gsap.to(out, {
      yPercent: -140,
      rotation: rest(from) + (from % 2 ? -9 : 9),
      duration: 0.38,
      ease: 'power2.inOut',
      overwrite: true,
      onComplete: () => {
        cur = to;
        restack();
        out.style.zIndex = '0';
        gsap.to(out, { yPercent: 0, rotation: rest(from), duration: 0.38, ease: 'power2.out', overwrite: true, onComplete: settle });
      },
    });
  };

  const prev = () => {
    const from = cur;
    const to = (cur - 1 + n) % n;
    const inc = cards[to];
    if (!live) {
      cur = to;
      restack();
      return;
    }
    busy = true;
    gsap.to(cards[from], { rotation: rest(from), duration: 0.35, ease: 'power2.out', overwrite: true });
    gsap.to(inc, {
      yPercent: 120,
      rotation: rest(to) + (to % 2 ? -8 : 8),
      duration: 0.38,
      ease: 'power2.inOut',
      overwrite: true,
      onComplete: () => {
        cur = to;
        restack();
        inc.style.zIndex = String(n + 10);
        gsap.to(inc, { yPercent: 0, rotation: 0, duration: 0.38, ease: 'power2.out', overwrite: true, onComplete: settle });
      },
    });
  };

  function go(dir: number) {
    if (n < 2) return;
    if (busy) {
      queued = dir;
      return;
    }
    (dir > 0 ? next : prev)();
  }

  const arrowHandlers = arrows.map((b) => {
    const onClick = (e: Event) => {
      e.stopPropagation();
      go(+b.dataset.dir!);
    };
    b.addEventListener('click', onClick);
    return { b, onClick };
  });

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  };
  stack.addEventListener('keydown', onKeyDown);

  const upper = (e: MouseEvent) => {
    const r = panel.getBoundingClientRect();
    return e.clientY - r.top < r.height / 2;
  };
  const onPanelClick = (e: MouseEvent) => {
    if ((e.target as Element).closest('.hs-reviews-arrow')) return;
    go(!mqHover().matches || upper(e) ? 1 : -1);
  };
  panel.addEventListener('click', onPanelClick);

  let cleanupCursor: (() => void) | null = null;
  if (live && mqHover().matches) {
    const cur2 = $('.hs-reviews-cursor', root);
    const x = gsap.quickTo(cur2, 'x', { duration: 0.15, ease: 'power2.out' });
    const y = gsap.quickTo(cur2, 'y', { duration: 0.15, ease: 'power2.out' });
    let dir = 180;
    let shown = false;
    gsap.set(cur2, { scale: 0, opacity: 0, rotation: dir });
    panel.classList.add('hs-has-cursor');

    const show = (on: boolean) => {
      if (on === shown) return;
      shown = on;
      gsap.to(
        cur2,
        on
          ? { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)', overwrite: 'auto' }
          : { scale: 0, opacity: 0, duration: 0.2, ease: 'power2.in', overwrite: 'auto' },
      );
    };
    const aim = (e: PointerEvent) => {
      const want = upper(e) ? 180 : 0;
      if (want !== dir) {
        dir = want;
        gsap.to(cur2, { rotation: dir, duration: 0.25, ease: 'power2.out' });
      }
    };
    const onEnter = (e: PointerEvent) => {
      const r = panel.getBoundingClientRect();
      gsap.set(cur2, { x: e.clientX - r.left, y: e.clientY - r.top });
      dir = upper(e) ? 180 : 0;
      gsap.set(cur2, { rotation: dir });
      show(true);
    };
    const onMove = (e: PointerEvent) => {
      const r = panel.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
      aim(e);
      show(!(e.target as Element).closest('.hs-reviews-arrow'));
    };
    const onLeave = () => show(false);

    panel.addEventListener('pointerenter', onEnter);
    panel.addEventListener('pointermove', onMove);
    panel.addEventListener('pointerleave', onLeave);

    cleanupCursor = () => {
      panel.removeEventListener('pointerenter', onEnter);
      panel.removeEventListener('pointermove', onMove);
      panel.removeEventListener('pointerleave', onLeave);
      panel.classList.remove('hs-has-cursor');
    };
  }

  if (live) {
    const nums = $$('.hs-reviews-stat b', root);
    ScrollTrigger.create({
      trigger: panel,
      start: 'top 70%',
      once: true,
      onEnter: () =>
        nums.forEach((el, i) => {
          const s = d.stats[i];
          const o = { v: 0 };
          gsap.to(o, {
            v: s.value,
            duration: 1.4,
            delay: i * 0.12,
            ease: 'power3.out',
            onUpdate: () => {
              el.textContent = o.v.toFixed(s.decimals) + s.suffix;
            },
          });
        }),
    });
  }

  return () => {
    arrowHandlers.forEach(({ b, onClick }) => b.removeEventListener('click', onClick));
    stack.removeEventListener('keydown', onKeyDown);
    panel.removeEventListener('click', onPanelClick);
    cleanupCursor?.();
  };
}
