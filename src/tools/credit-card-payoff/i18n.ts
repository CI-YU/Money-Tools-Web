import type { Locale } from '../../i18n/locales';

const en = {
	balance: 'Card balance',
	apr: 'APR',
	mode: 'I want to',
	modePayment: 'Pay a fixed amount each month',
	modeMonths: 'Be debt-free by a target date',
	payment: 'Monthly payment',
	months: 'Pay off within',
	monthsUnit: 'months',
	minPct: 'Card minimum: interest +',
	minPctHint: 'Percent of the balance (1% is common in the US)',
	minFloor: 'Minimum payment floor',
	time: 'Debt-free in',
	interest: 'Total interest',
	total: 'Total paid',
	needed: 'Payment needed',
	never: 'Never — the payment doesn’t cover the interest',
	vsMin: 'Paying only the card minimum (starting at {first}) would take {time} and cost {interest} in interest — {saved} more than your plan.',
	vsMinBetter: 'Paying only the card minimum would take {time} and cost {interest} in interest.',
	tip: 'Tip: keep paying the first minimum ({first}) every month instead of letting it shrink, and you’d be debt-free in {time} with {interest} interest.',
	chartTitle: 'Balance over time',
	yourPlan: 'Your plan',
	minimums: 'Minimum payments',
	optionsTitle: 'Other monthly payments',
	paymentCol: 'Monthly payment',
	timeCol: 'Time to pay off',
	interestCol: 'Interest',
};

export type CardStrings = typeof en;
const STRINGS: Partial<Record<Locale, CardStrings>> = { en };
export const strings = (lang: Locale): CardStrings => STRINGS[lang] ?? en;
