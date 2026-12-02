import type { Locale } from '../../i18n/locales';

const en = {
	amount: 'Amount',
	rate: 'Inflation rate',
	rateHint: 'Average per year — central banks often target about 2%',
	years: 'Years',
	nominal: 'Your savings or investment return',
	nominalHint: 'Optional: to see whether you keep up with inflation',
	futureCost: 'Will cost',
	power: 'Today’s money will buy',
	loss: 'Purchasing power lost',
	doubles: 'Prices double every',
	summary: 'Something that costs {amount} today will cost about {future} in {years} years at {rate} inflation. Meanwhile {amount} in cash will only buy what {power} buys today.',
	real: 'At {nominal}, your real return is {real} a year — {verdict}.',
	ahead: 'you stay ahead of inflation',
	behind: 'you lose purchasing power',
	chartTitle: 'Rising prices vs shrinking cash',
	costLine: 'Cost of the same things',
	powerLine: 'What the cash buys (today’s money)',
	table: 'Year by year',
	year: 'Year',
};

export type InflationStrings = typeof en;
const STRINGS: Partial<Record<Locale, InflationStrings>> = { en };
export const strings = (lang: Locale): InflationStrings => STRINGS[lang] ?? en;
