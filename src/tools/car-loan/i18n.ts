import type { Locale } from '../../i18n/locales';

const en = {
	price: 'Car price',
	down: 'Down payment',
	tradeIn: 'Trade-in value',
	tradeInOwed: 'Still owed on trade-in',
	tradeInOwedHint: 'Any negative equity is added to the new loan',
	taxRate: 'Sales tax',
	taxHint: 'Charged on price minus trade-in. Use 0 if tax is included in the price.',
	fees: 'Fees added to the loan',
	feesHint: 'Registration, documentation, dealer fees',
	rate: 'Interest rate (APR)',
	months: 'Loan term',
	monthsUnit: 'months',
	payment: 'Monthly payment',
	financed: 'Amount financed',
	totalInterest: 'Total interest',
	totalCost: 'Total cost of the car',
	summary: 'You finance {financed} (including {tax} sales tax and {fees} fees). Over {term} you pay {interest} in interest, so the car costs {total} in total.',
	negative: 'Heads up: {amount} of negative equity from your trade-in is being rolled into this loan.',
	termsTitle: 'Compare loan terms',
	termCol: 'Term',
};

export type CarStrings = typeof en;
const STRINGS: Partial<Record<Locale, CarStrings>> = { en };
export const strings = (lang: Locale): CarStrings => STRINGS[lang] ?? en;
