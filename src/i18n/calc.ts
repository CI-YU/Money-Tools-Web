import type { Locale } from './locales';

/** Strings shared by every calculator form. */
const en = {
	currency: 'Currency',
	copyLink: 'Copy link to this result',
	copied: 'Link copied',
	reset: 'Reset',
	invalid: 'Enter a number between {min} and {max}.',
	staleNote: 'Fix the highlighted field to update these results.',
	staleLabel: 'Out of date',
	more: 'More options',
	years: 'yrs',
	months: 'months',
	year: 'Year',
	month: 'Month',
	never: 'Never',
};

export type CalcStrings = typeof en;
const STRINGS: Partial<Record<Locale, CalcStrings>> = { en };
export const calcStrings = (lang: Locale): CalcStrings => STRINGS[lang] ?? en;

/** "3 years 4 months" style duration from a month count. */
export function formatDuration(months: number, lang: Locale = 'en'): string {
	void lang;
	const m = Math.max(0, Math.round(months));
	const y = Math.floor(m / 12);
	const r = m % 12;
	const parts: string[] = [];
	if (y) parts.push(`${y} ${y === 1 ? 'year' : 'years'}`);
	if (r || !y) parts.push(`${r} ${r === 1 ? 'month' : 'months'}`);
	return parts.join(' ');
}
