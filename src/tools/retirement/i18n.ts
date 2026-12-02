import type { Locale } from '../../i18n/locales';

const en = {
	age: 'Current age',
	retireAge: 'Retirement age',
	savings: 'Retirement savings today',
	monthly: 'Monthly contribution',
	monthlyHint: 'Include any employer match',
	returnPct: 'Expected return',
	returnHint: 'Per year, before inflation',
	inflation: 'Inflation',
	contribGrowth: 'Increase contributions each year by',
	withdrawal: 'Withdrawal rate in retirement',
	withdrawalHint: '4% is the classic rule of thumb',
	balance: 'Savings at retirement',
	real: 'In today’s money',
	income: 'Yearly income it could provide',
	incomeHint: '(today’s money)',
	monthlyIncome: 'That’s about {amount} a month in today’s money.',
	summary: 'Over {years} years you contribute {contributed}; investment growth adds {growth}.',
	chartTitle: 'Projected savings',
	nominal: 'Balance (future money)',
	realLine: 'Balance (today’s money)',
	contributedLine: 'Money you put in',
	table: 'Projection by age',
	ageCol: 'Age',
};

export type RetireStrings = typeof en;
const STRINGS: Partial<Record<Locale, RetireStrings>> = { en };
export const strings = (lang: Locale): RetireStrings => STRINGS[lang] ?? en;
