import type { Locale } from '../../i18n/locales';

const en = {
	amount: 'Loan amount',
	rate: 'Interest rate (APR)',
	months: 'Loan term',
	monthsHint: '60 months = 5 years',
	monthsUnit: 'months',
	payment: 'Monthly payment',
	totalInterest: 'Total interest',
	totalPaid: 'Total repaid',
	interestShare: 'Interest as % of the loan',
	summary: 'Borrowing {amount} at {rate} for {term} costs {interest} in interest — you repay {total} in total.',
	chartTitle: 'Balance remaining',
	balance: 'Balance',
	table: 'Amortization schedule (yearly)',
	principal: 'Principal paid',
	interest: 'Interest paid',
	termsTitle: 'Same loan, different terms',
	termCol: 'Term',
};

export type LoanStrings = typeof en;
const STRINGS: Partial<Record<Locale, LoanStrings>> = { en };
export const strings = (lang: Locale): LoanStrings => STRINGS[lang] ?? en;
