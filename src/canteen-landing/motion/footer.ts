import { $, $$, clamp, gsap, isLive, layoutChanged, ScrollTrigger } from './env';

export function initFooter(root: HTMLElement): () => void {
  const brand = $('.hs-foot-brand', root);
  const all = $$('.hs-foot-letter', brand);

  const fit = () => {
    brand.style.fontSize = '100px';
    const natural = all.reduce((w, l) => w + l.getBoundingClientRect().width, 0);
    brand.style.fontSize = ((100 * brand.clientWidth) / Math.max(1, natural)).toFixed(1) + 'px';
  };
  fit();
  addEventListener('resize', fit);

  const onFontsDone = () => {
    fit();
    layoutChanged();
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onFontsDone);
  document.fonts?.addEventListener('loadingdone', onFontsDone);

  if (isLive()) {
    gsap.from($$('.hs-foot-say-mask > span', root), {
      yPercent: 115,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'back.out(1.6)',
      scrollTrigger: { trigger: root, start: 'top 80%', toggleActions: 'play none none none' },
    });

    let sprung = false;
    const spring = () => {
      if (sprung) return;
      sprung = true;
      gsap.killTweensOf(brand);
      gsap.to(brand, { scaleY: 1, duration: 1.4, ease: 'elastic.out(1.2,0.35)', overwrite: 'auto' });
    };

    gsap.set(brand, { scaleY: 0.15 });
    ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (self.progress >= 0.9) {
          spring();
          return;
        }
        sprung = false;
        const pull = Math.min(Math.abs(self.getVelocity() || 0) / 1500, 0.25);
        const target = self.direction === 1 ? 0.15 + self.progress * 1.15 + pull : 0.15 + self.progress * 0.95;
        gsap.to(brand, { scaleY: clamp(target, 0.15, 1.4), duration: 0.1, ease: 'power1.out', overwrite: 'auto' });
      },
      onLeave: spring,
      onLeaveBack: () => {
        sprung = false;
        gsap.killTweensOf(brand);
        gsap.to(brand, { scaleY: 0.15, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
      },
    });
  }

  return () => {
    removeEventListener('resize', fit);
    document.fonts?.removeEventListener('loadingdone', onFontsDone);
  };
}
