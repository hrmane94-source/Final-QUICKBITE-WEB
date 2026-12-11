import { RIBBON_WORDS } from '../util';
import { $, gsap, isLive, lerp } from './env';

export function initRibbon(el: HTMLElement): () => void {
  if (!isLive()) return () => {};
  const text = $<SVGTextElement>('text', el);
  const tp = $<SVGTextPathElement>('textPath', el);
  let seg = 0;
  let off = 0;
  let last = performance.now();
  let boost = 0;
  let on = true;
  let lastY = scrollY;

  const measure = () => {
    try {
      seg = text.getSubStringLength(0, RIBBON_WORDS.length);
    } catch {
      seg = 0;
    }
  };
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  document.fonts?.addEventListener('loadingdone', measure);

  const io = new IntersectionObserver((es) => {
    on = es[0].isIntersecting;
  });
  io.observe(el);

  const tick = () => {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const dy = scrollY - lastY;
    lastY = scrollY;
    boost = lerp(boost, dy * 4, 0.12);
    if (!on || !seg) return;
    off = (off + (70 + boost) * dt) % seg;
    if (off < 0) off += seg;
    tp.setAttribute('startOffset', (-off).toFixed(1));
  };

  gsap.ticker.add(tick);

  return () => {
    gsap.ticker.remove(tick);
    io.disconnect();
    document.fonts?.removeEventListener('loadingdone', measure);
  };
}
