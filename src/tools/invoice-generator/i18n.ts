import type { Locale } from '../../i18n/locales';
import en from './strings/en';

/** One file per language in ./strings/<lang>.ts, typed against English. */
export type InvoiceStrings = typeof en;
const files = import.meta.glob<{ default: InvoiceStrings }>('./strings/*.ts', { eager: true });
const STRINGS = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.slice(10, -3), mod.default])) as Partial<Record<Locale, InvoiceStrings>>;
export const strings = (lang: Locale): InvoiceStrings => STRINGS[lang] ?? en;
