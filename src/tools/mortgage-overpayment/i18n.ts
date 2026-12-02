import type { Locale } from '../../i18n/locales';

const en = {
	balance: 'Mortgage balance',
	balanceHint: 'What you still owe today',
	rate: 'Interest rate',
	years: 'Remaining term',
	extraMonthly: 'Extra payment each month',
	lumpSum: 'One-off overpayment today',
	extraYearly: 'Extra payment once a year',
	payment: 'Regular monthly payment',
	interestSaved: 'Interest saved',
	timeSaved: 'Time saved',
	newTerm: 'Mortgage-free in',
	totalInterest: 'Total interest',
	without: 'Without overpaying',
	with: 'With overpayments',
	summary: 'Overpaying cuts total interest from {base} to {over} and clears the mortgage {saved} sooner.',
	summaryNone: 'Add an extra monthly, yearly or one-off payment to see how much you save.',
	chartTitle: 'Remaining balance',
	table: 'Year-by-year balance',
	interestPaid: 'Interest paid',
	balanceCol: 'Balance',
	limitNote: 'Many lenders limit penalty-free overpayments (often 10% of the balance a year). Check your mortgage terms first.',
};

export type MortgageStrings = typeof en;
const STRINGS: Partial<Record<Locale, MortgageStrings>> = { en };
export const strings = (lang: Locale): MortgageStrings => STRINGS[lang] ?? en;
