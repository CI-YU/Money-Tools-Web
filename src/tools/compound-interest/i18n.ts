import type { Locale } from '../../i18n/locales';

const en = {
	currency: 'Currency',
	principal: 'Initial deposit',
	monthly: 'Monthly contribution',
	rate: 'Annual interest rate',
	rateHint: 'Expected yearly return or savings APR',
	years: 'Years to grow',
	frequency: 'Compounding frequency',
	frequencies: {
		annually: 'Annually',
		semiannually: 'Semi-annually',
		quarterly: 'Quarterly',
		monthly: 'Monthly',
		daily: 'Daily',
	},
	advanced: 'More options',
	timing: 'Contributions are made at the',
	timingEnd: 'End of each month',
	timingStart: 'Start of each month',
	growth: 'Increase contributions each year by',
	inflation: 'Inflation rate',
	inflationHint: 'Used for the “in today’s money” figure',
	finalBalance: 'Future balance',
	totalContributions: 'Total contributions',
	totalInterest: 'Total interest earned',
	realBalance: 'In today’s money',
	summary: 'Effective annual rate {apy}. At this rate money doubles about every {double} years.',
	summaryNoGrowth: 'With a 0% rate your balance only grows by what you contribute.',
	chartTitle: 'Balance by year',
	legendContrib: 'Contributions',
	legendInterest: 'Interest',
	table: 'Year-by-year breakdown',
	year: 'Year',
	yearContrib: 'Added',
	yearInterest: 'Interest',
	balance: 'Balance',
	copyLink: 'Copy link to this result',
	copied: 'Link copied',
	reset: 'Reset',
	invalid: 'Enter a number between {min} and {max}',
};

export type CompoundStrings = typeof en;
const STRINGS: Partial<Record<Locale, CompoundStrings>> = { en };
export const strings = (lang: Locale): CompoundStrings => STRINGS[lang] ?? en;

/** Currencies offered in the picker, with the Intl locale used to format them. */
export const CURRENCIES = [
	{ code: 'USD', locale: 'en-US' },
	{ code: 'EUR', locale: 'de-DE' },
	{ code: 'GBP', locale: 'en-GB' },
	{ code: 'CAD', locale: 'en-CA' },
	{ code: 'AUD', locale: 'en-AU' },
	{ code: 'INR', locale: 'en-IN' },
	{ code: 'JPY', locale: 'ja-JP' },
	{ code: 'CHF', locale: 'de-CH' },
] as const;

export const DEFAULT_CURRENCY: Partial<Record<Locale, string>> = { en: 'USD', de: 'EUR', es: 'EUR', fr: 'EUR', pt: 'BRL' };
