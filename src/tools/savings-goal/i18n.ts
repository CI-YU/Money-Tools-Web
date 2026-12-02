import type { Locale } from '../../i18n/locales';

const en = {
	goal: 'Savings goal',
	current: 'Already saved',
	years: 'Years to reach it',
	extraMonths: 'Plus months',
	rate: 'Interest / return per year',
	rateHint: 'Savings account APY or expected investment return',
	monthly: 'Save each month',
	weekly: 'About per week',
	deposits: 'Total you deposit',
	interest: 'Interest earned',
	already: 'Already on track — no deposits needed',
	summary: 'Save {monthly} a month for {time} and, with {rate} interest, you’ll reach {goal}. Interest covers {interest} of it.',
	alreadySummary: 'Your current savings will grow past {goal} on their own at this rate.',
	chartTitle: 'Your savings over time',
	balance: 'Balance',
	contributed: 'Money you put in',
	timesTitle: 'Monthly saving for other deadlines',
	timeCol: 'Time to goal',
};

export type GoalStrings = typeof en;
const STRINGS: Partial<Record<Locale, GoalStrings>> = { en };
export const strings = (lang: Locale): GoalStrings => STRINGS[lang] ?? en;
