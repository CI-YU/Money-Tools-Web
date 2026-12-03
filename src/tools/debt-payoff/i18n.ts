import { AMOUNT_SCALE } from '../../lib/currency';
import type { Locale } from '../../i18n/locales';
import en from './strings/en';

/** One file per language in ./strings/<lang>.ts, typed against English. */
export type DebtStrings = typeof en;
const files = import.meta.glob<{ default: DebtStrings }>('./strings/*.ts', { eager: true });
const STRINGS = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.slice(10, -3), mod.default])) as Partial<Record<Locale, DebtStrings>>;
export const strings = (lang: Locale): DebtStrings => STRINGS[lang] ?? en;

/** Example debts shown on first load; names come from the language's strings. */
export const defaultDebts = (names: string[], lang = 'en') => {
	const k = AMOUNT_SCALE[lang] ?? 1;
	// Taiwan caps credit card interest at 15%; car and personal loans are cheaper too.
	const apr = lang === 'zh-tw' ? [15, 4, 7] : [22.9, 7.5, 12];
	return [
		{ name: names[0] ?? 'Credit card', balance: 6000 * k, apr: apr[0]!, minPayment: 180 * k },
		{ name: names[1] ?? 'Car loan', balance: 12000 * k, apr: apr[1]!, minPayment: 290 * k },
		{ name: names[2] ?? 'Personal loan', balance: 4000 * k, apr: apr[2]!, minPayment: 120 * k },
	];
};
