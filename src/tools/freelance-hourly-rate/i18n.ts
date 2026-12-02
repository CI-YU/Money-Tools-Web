import type { Locale } from '../../i18n/locales';

const en = {
	takeHome: 'Take-home pay you want per year',
	takeHomeHint: 'After income tax — what an equivalent salary would leave you',
	expenses: 'Business expenses per year',
	expensesHint: 'Software, equipment, insurance, accountant, health cover, pension…',
	taxRate: 'Tax rate on profit',
	taxHint: 'Income tax + self-employment / social contributions',
	hoursPerWeek: 'Hours you work per week',
	weeksOff: 'Weeks off per year',
	weeksOffHint: 'Vacation, public holidays and sick days',
	billablePct: 'Billable share of your time',
	billableHint: 'The rest is admin, sales, invoicing and learning',
	buffer: 'Safety buffer',
	bufferHint: 'For quiet months and late payers',
	hourly: 'Minimum hourly rate',
	daily: 'Day rate (8 hours)',
	monthly: 'Revenue needed per month',
	hours: 'Billable hours per year',
	summary: 'To take home {takeHome} you need {revenue} in revenue a year from {hours} billable hours across {weeks} working weeks.',
	impossible: 'With 0 billable hours no rate can work — increase hours, billable share or working weeks.',
	splitTitle: 'Where each year of revenue goes',
	partTakeHome: 'Take-home pay',
	partTax: 'Tax',
	partExpenses: 'Business expenses',
	partBuffer: 'Safety buffer',
	billableTitle: 'Your rate at different billable shares',
	billableCol: 'Billable share',
	hoursCol: 'Billable hours / year',
	rateCol: 'Hourly rate',
};

export type RateStrings = typeof en;
const STRINGS: Partial<Record<Locale, RateStrings>> = { en };
export const strings = (lang: Locale): RateStrings => STRINGS[lang] ?? en;
