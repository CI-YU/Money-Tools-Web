import type { Locale } from './locales';
import en from './calc/en';

/** Strings shared by every calculator form: one file per language in ./calc/<lang>.ts. */
export type CalcStrings = typeof en;
const files = import.meta.glob<{ default: CalcStrings }>('./calc/*.ts', { eager: true });
const STRINGS = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.slice(7, -3), mod.default])) as Partial<Record<string, CalcStrings>>;
export const calcStrings = (lang: Locale | string): CalcStrings => STRINGS[lang] ?? STRINGS[String(lang).toLowerCase()] ?? STRINGS[String(lang).slice(0, 2)] ?? en;

/** Page language on the client (falls back to English on the server). */
const pageLang = () => (typeof document !== 'undefined' ? document.documentElement.lang : 'en') || 'en';

/** "3 years 4 months" style duration from a month count, in the page's language. */
export function formatDuration(months: number, lang: string = pageLang()): string {
	const words = calcStrings(lang).duration;
	const rules = new Intl.PluralRules(lang);
	const m = Math.max(0, Math.round(months));
	const y = Math.floor(m / 12);
	const r = m % 12;
	const word = (unit: 'year' | 'month', n: number) => {
		const forms = words[unit] as Record<string, string>;
		return (forms[rules.select(n)] ?? forms.other!).replace('{n}', String(n));
	};
	const parts: string[] = [];
	if (y) parts.push(word('year', y));
	if (r || !y) parts.push(word('month', r));
	return parts.join(words.join);
}
