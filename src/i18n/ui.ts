import type { Locale } from './locales';
import en from './ui/en';

/** Shared UI strings: one file per language in ./ui/<lang>.ts, typed against English. */
export type UIStrings = typeof en;
const files = import.meta.glob<{ default: UIStrings }>('./ui/*.ts', { eager: true });
const UI = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.slice(5, -3), mod.default])) as Partial<Record<Locale, UIStrings>>;

export const t = (lang: Locale): UIStrings => UI[lang] ?? en;
