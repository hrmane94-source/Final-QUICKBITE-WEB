import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
export const mqReduce = () => matchMedia('(prefers-reduced-motion: reduce)');
export const mqMobile = () => matchMedia('(max-width: 991px)');
export const mqPhone = () => matchMedia('(max-width: 767px)');
export const mqHover = () => matchMedia('(hover: hover) and (pointer: fine)');
export const reduced = () => mqReduce().matches;
export const isLive = () => !reduced();

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const docTop = (el: HTMLElement | null) => {
  let y = 0;
  while (el) {
    y += el.offsetTop;
    el = el.offsetParent as HTMLElement | null;
  }
  return y;
};

/* Matches the scoped --u scale factor inside .hs-root */
export const getDesignUnit = () => {
  const w = window.innerWidth;
  let ideal = 1440;
  let min = 992;
  let max = 1920;
  if (w <= 479) {
    ideal = 390;
    min = 320;
    max = 479;
  } else if (w <= 767) {
    ideal = 550;
    min = 480;
    max = 767;
  } else if (w <= 991) {
    ideal = 834;
    min = 768;
    max = 991;
  }
  return Math.min(max, Math.max(min, w)) / ideal;
};

export const layoutChanged = () => dispatchEvent(new Event('hs:layout:change'));
