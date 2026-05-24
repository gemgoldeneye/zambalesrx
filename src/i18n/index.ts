// useT() — read the active dictionary from the tweaks store.
// Also exposes locale-aware date formatters that flip with the language.

import { useTweaks, type Lang } from '@/lib/tweaks';
import { en } from './en';
import { tl } from './tl';
import type { Dict } from './types';

const DICTS: Record<Lang, Dict> = { en, tl };

export const dictFor = (lang: Lang): Dict => DICTS[lang];

export function useT(): Dict {
  const lang = useTweaks((s) => s.language);
  return DICTS[lang];
}

export function useLang(): Lang {
  return useTweaks((s) => s.language);
}

// Date formatting helpers. The tl branch uses fil-PH, which Intl picks the
// right month/weekday names from automatically (e.g. "Mayo", "Sabado").
const localeFor = (lang: Lang): string => (lang === 'tl' ? 'fil-PH' : 'en-US');

export function fmtDate(
  date: string | Date,
  lang: Lang,
  opts: { year?: boolean } = {},
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(localeFor(lang), {
    month: 'short',
    day: 'numeric',
    year: opts.year ? 'numeric' : undefined,
  });
}

export function fmtDateLong(date: string | Date, lang: Lang): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(localeFor(lang), {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function useFmtDate() {
  const lang = useLang();
  return (date: string | Date, opts: { year?: boolean } = {}) =>
    fmtDate(date, lang, opts);
}

export function useFmtDateLong() {
  const lang = useLang();
  return (date: string | Date) => fmtDateLong(date, lang);
}

export type { Dict } from './types';
