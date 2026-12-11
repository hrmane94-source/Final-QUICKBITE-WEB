import { $, $$, gsap, isLive } from './env';

export function initConveyor(el: HTMLElement): () => void {
  if (!isLive()) {
    el.style.overflowX = 'auto';
    return () => {
      el.style.overflowX = '';
    };
  }
  const track = $('.hs-conv-track', el);
  gsap.fromTo(
    track,
    { x: () => innerWidth * 0.12 },
    {
      x: () => -(track.scrollWidth - innerWidth * 0.88),
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
    },
  );
  $$('.hs-conv-art', el).forEach((art, i) => {
    gsap.fromTo(
      art,
      { rotation: -30 },
      {
        rotation: 30 * (i % 2 ? -1 : 1) + 20,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      },
    );
  });
  return () => {};
}
