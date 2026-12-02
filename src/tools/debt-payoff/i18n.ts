import type { Locale } from '../../i18n/locales';
import en from './strings/en';

/** One file per language in ./strings/<lang>.ts, typed against English. */
export type DebtStrings = typeof en;
const files = import.meta.glob<{ default: DebtStrings }>('./strings/*.ts', { eager: true });
const STRINGS = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.slice(10, -3), mod.default])) as Partial<Record<Locale, DebtStrings>>;
export const strings = (lang: Locale): DebtStrings => STRINGS[lang] ?? en;

/** Example debts shown on first load; names come from the language's strings. */
export const defaultDebts = (names: string[]) => [
	{ name: names[0] ?? 'Credit card', balance: 6000, apr: 22.9, minPayment: 180 },
	{ name: names[1] ?? 'Car loan', balance: 12000, apr: 7.5, minPayment: 290 },
	{ name: names[2] ?? 'Personal loan', balance: 4000, apr: 12, minPayment: 120 },
];
