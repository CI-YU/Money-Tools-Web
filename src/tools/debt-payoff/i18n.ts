import type { Locale } from '../../i18n/locales';

const en = {
	debts: 'Your debts',
	name: 'Name',
	balance: 'Balance',
	apr: 'APR',
	minPayment: 'Minimum / month',
	remove: 'Remove',
	add: '+ Add a debt',
	newDebt: 'Debt',
	extra: 'Extra you can pay each month',
	extraHint: 'On top of all the minimum payments',
	strategy: 'Show payoff order for',
	avalanche: 'Avalanche (highest APR first)',
	snowball: 'Snowball (smallest balance first)',
	minimumOnly: 'Minimums only',
	debtFree: 'Debt-free in',
	interest: 'Total interest',
	monthly: 'Total monthly payment',
	vsMinimum: 'Paying only the minimums would take {time} and cost {interest} in interest.',
	vsMinimumNever: 'Paying only the minimums would never clear these debts — the interest is larger than the payments.',
	compare: '{better} saves {amount} in interest compared with {worse}.',
	same: 'Both methods cost the same here — they pay off in the same order.',
	never: 'Never — the payments don’t cover the interest.',
	chartTitle: 'Total debt remaining',
	order: 'Payoff order',
	paidOff: 'Paid off',
	monthsFromNow: 'month {n}',
	invalidRow: 'Check this debt’s numbers',
	noDebts: 'Add at least one debt.',
};

export type DebtStrings = typeof en;
const STRINGS: Partial<Record<Locale, DebtStrings>> = { en };
export const strings = (lang: Locale): DebtStrings => STRINGS[lang] ?? en;

export const DEFAULT_DEBTS = [
	{ name: 'Credit card', balance: 6000, apr: 22.9, minPayment: 180 },
	{ name: 'Car loan', balance: 12000, apr: 7.5, minPayment: 290 },
	{ name: 'Personal loan', balance: 4000, apr: 12, minPayment: 120 },
];
