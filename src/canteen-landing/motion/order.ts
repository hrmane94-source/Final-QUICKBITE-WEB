import { $$, gsap, isLive, ScrollTrigger } from './env';

export function initOrder(root: HTMLElement): () => void {
  if (!isLive()) return () => {};
  const tags = $$('.hs-order-head .hs-tag', root);
  ScrollTrigger.create({
    trigger: root,
    start: 'top 60%',
    once: true,
    onEnter: () => {
      gsap.from(tags, { scale: 0.4, opacity: 0, rotation: '-=18', duration: 0.5, ease: 'back.out(2)', stagger: 0.14 });
    },
  });
  return () => {};
}
