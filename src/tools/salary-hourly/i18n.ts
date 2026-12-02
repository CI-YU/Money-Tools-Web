import type { Locale } from '../../i18n/locales';

const en = {
	amount: 'Pay',
	period: 'Per',
	periods: { hourly: 'Hour', daily: 'Day', weekly: 'Week', biweekly: 'Two weeks', monthly: 'Month', yearly: 'Year' },
	hoursPerWeek: 'Hours per week',
	daysPerWeek: 'Days per week',
	weeksPerYear: 'Paid weeks per year',
	weeksHint: '52 if holidays are paid; fewer for unpaid time off',
	hourly: 'Hourly',
	yearly: 'Yearly',
	monthly: 'Monthly',
	weekly: 'Weekly',
	table: 'Your pay in every period',
	periodCol: 'Period',
	payCol: 'Pay',
	note: 'Based on {hours} paid hours a year ({hpw} hours × {weeks} weeks). These are gross figures before tax.',
	quickTitle: 'Common salaries converted',
	salaryCol: 'Yearly salary',
	hourlyCol: 'Hourly',
	monthlyCol: 'Monthly',
};

export type HourlyStrings = typeof en;
const STRINGS: Partial<Record<Locale, HourlyStrings>> = { en };
export const strings = (lang: Locale): HourlyStrings => STRINGS[lang] ?? en;
