import type { Locale } from '../../i18n/locales';

const en = {
	age: 'Current age',
	savings: 'Invested savings today',
	savingsHint: 'Retirement accounts, index funds, etc. — not your home',
	income: 'Annual take-home pay',
	incomeHint: 'After tax',
	spending: 'Annual spending',
	realReturn: 'Expected return after inflation',
	realReturnHint: '4–7% is a common range for a stock-heavy portfolio',
	withdrawalRate: 'Safe withdrawal rate',
	withdrawalHint: 'The “4% rule” is the classic starting point',
	retirementPct: 'Retirement spending',
	retirementHint: 'As a % of what you spend today',
	target: 'Your FIRE number',
	yearsToFire: 'Time to financial independence',
	fireAge: 'Age at FIRE',
	savingsRate: 'Savings rate',
	already: 'You’re already there 🎉',
	never: 'Not within 70 years',
	summary: 'You save {saved} a year. Invested at {ret} after inflation, your portfolio reaches {target} — {swr} of which covers {spend} a year — in about {time}.',
	summaryNever: 'At this savings rate the portfolio doesn’t reach {target}. Try spending less, earning more or a higher return.',
	passive: 'Your current savings could already support about {amount} a year.',
	chartTitle: 'Portfolio vs FIRE number (today’s money)',
	portfolio: 'Portfolio',
	targetLine: 'FIRE number',
	table: 'Year-by-year projection',
	ageCol: 'Age',
	progress: 'Progress',
};

export type FireStrings = typeof en;
const STRINGS: Partial<Record<Locale, FireStrings>> = { en };
export const strings = (lang: Locale): FireStrings => STRINGS[lang] ?? en;
