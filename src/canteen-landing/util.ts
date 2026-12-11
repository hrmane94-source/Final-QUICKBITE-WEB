import type { CSSProperties } from 'react';
import { DATA, pad2 } from './content';

export const vars = (v: Record<string, string | number | undefined>) => v as CSSProperties;

export const clockText = (sec: number) => `${pad2(Math.floor(sec / 60))}:${pad2(sec % 60)}`;

export const RIBBON_WORDS = DATA.ribbon.map((w) => w + '  •  ').join('');
