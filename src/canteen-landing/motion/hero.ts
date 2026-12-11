import { $, $$, gsap, isLive, mqHover } from './env';

export function initHero(root: HTMLElement): () => void {
  if (!isLive()) return () => {};
  const pills = $$('.hs-hero-pill', root);
  const loops = $$('.hs-hero-pour', root);

  gsap.from($$('.hs-hero-line', root), {
    yPercent: 22,
    opacity: 0,
    duration: 0.9,
    ease: 'expo.out',
    stagger: 0.08,
  });
  gsap.from($('.hs-hero-globe', root), {
    yPercent: 16,
    duration: 1.2,
    ease: 'expo.out',
    delay: 0.1,
  });
  [0.45, 0.56, 0.7].forEach((delay, i) => {
    const target = pills[i]?.firstElementChild;
    if (target) {
      gsap.from(target, {
        scale: 0.5,
        opacity: 0,
        rotation: '-=14',
        duration: 0.5,
        ease: 'back.out(2)',
        delay,
      });
    }
  });
  gsap.fromTo(
    loops,
    { strokeDasharray: 1, strokeDashoffset: 1 },
    { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', delay: 0.2, stagger: 0.15 },
  );
  gsap.from($$('.hs-hero-loop circle', root), {
    scale: 0,
    transformOrigin: '50% 50%',
    duration: 0.45,
    ease: 'back.out(2.4)',
    delay: (i: number) => 1.6 + i * 0.09,
  });

  gsap.to($('.hs-hero-loop--l', root), {
    yPercent: -8,
    rotation: -8,
    ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to($('.hs-hero-loop--r', root), {
    yPercent: -16,
    ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to($('.hs-hero-spin', root), {
    rotation: -50,
    ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to($('.hs-hero-title', root), {
    yPercent: -18,
    ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });

  if (!mqHover().matches) return () => {};

  const quick = (el: Element, prop: string, duration: number) => gsap.quickTo(el, prop, { duration, ease: 'power3' });
  const movers = pills.map((el) => ({
    el,
    x: quick(el, 'x', 0.6),
    y: quick(el, 'y', 0.6),
    r: quick(el, 'rotation', 0.6),
  }));
  const bits = $$('.hs-hero-bit', root).map((el, i) => ({
    k: 10 + (i % 3) * 9,
    x: quick(el, 'x', 1),
    y: quick(el, 'y', 1),
  }));

  let raf = 0;
  let px = 0;
  let py = 0;
  const run = () => {
    raf = 0;
    movers.forEach((m) => {
      const b = m.el.getBoundingClientRect();
      const cx = b.left + b.width / 2 - +gsap.getProperty(m.el, 'x');
      const cy = b.top + b.height / 2 - +gsap.getProperty(m.el, 'y');
      const dx = cx - px;
      const dy = cy - py;
      const dist = Math.hypot(dx, dy) || 1;
      const f = Math.max(0, 1 - dist / 260);
      m.x((dx / dist) * f * 30);
      m.y((dy / dist) * f * 30);
      m.r((dx / dist) * f * 10);
    });
    const nx = px / innerWidth - 0.5;
    const ny = py / innerHeight - 0.5;
    bits.forEach((b) => {
      b.x(-nx * b.k * 2);
      b.y(-ny * b.k * 2);
    });
  };

  const onMove = (e: PointerEvent) => {
    px = e.clientX;
    py = e.clientY;
    if (!raf) raf = requestAnimationFrame(run);
  };
  const onLeave = () => {
    movers.forEach((m) => {
      m.x(0);
      m.y(0);
      m.r(0);
    });
    bits.forEach((b) => {
      b.x(0);
      b.y(0);
    });
  };

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);

  return () => {
    if (raf) cancelAnimationFrame(raf);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
  };
}
