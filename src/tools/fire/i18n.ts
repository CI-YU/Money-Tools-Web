import type { Locale } from '../../i18n/locales';
import en from './strings/en';

/** One file per language in ./strings/<lang>.ts, typed against English. */
export type FireStrings = typeof en;
const files = import.meta.glob<{ default: FireStrings }>('./strings/*.ts', { eager: true });
const STRINGS = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.slice(10, -3), mod.default])) as Partial<Record<Locale, FireStrings>>;
export const strings = (lang: Locale): FireStrings => STRINGS[lang] ?? en;
