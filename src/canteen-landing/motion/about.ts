import { $$, clamp, isLive, ScrollTrigger } from './env';

export function initAbout(root: HTMLElement): () => void {
  if (!isLive()) return () => {};
  const chars = $$('.hs-about-text i', root);
  const facts = $$('.hs-about-fact', root);
  const n = chars.length;
  const TAIL = 9;
  root.classList.add('hs-is-live');
  let last = 0;

  const paint = (p: number) => {
    const front = Math.round(clamp((p - 0.06) / 0.8, 0, 1) * (n + TAIL));
    if (front === last) return;
    for (let i = Math.max(0, Math.min(last, front) - TAIL - 1); i < Math.min(n, Math.max(last, front) + 1); i++) {
      const behind = front - i;
      chars[i].style.color =
        behind <= 0
          ? ''
          : behind > TAIL
            ? 'var(--hs-ink)'
            : `color-mix(in srgb,var(--hs-accent) ${Math.round(100 - (behind / TAIL) * 100)}%,var(--hs-ink))`;
    }
    last = front;
    facts.forEach((f, i) => f.classList.toggle('hs-is-in', p > [0.26, 0.5, 0.74][i]));
  };

  const st = ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => paint(s.progress),
    onRefresh: (s) => paint(s.progress),
  });

  return () => {
    st.kill();
    root.classList.remove('hs-is-live');
    chars.forEach((c) => {
      c.style.color = '';
    });
    facts.forEach((f) => f.classList.remove('hs-is-in'));
  };
}
