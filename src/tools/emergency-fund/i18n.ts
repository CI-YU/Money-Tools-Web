import type { Locale } from '../../i18n/locales';

const en = {
	essentialsTitle: 'Essential monthly costs',
	essentialsHint: 'Only what you’d still have to pay if your income stopped',
	housing: 'Rent or mortgage',
	utilities: 'Utilities & phone',
	food: 'Groceries',
	transport: 'Transport',
	insurance: 'Insurance & healthcare',
	debt: 'Minimum debt payments',
	other: 'Other essentials',
	months: 'Months of cover',
	monthsHint: '3 is a minimum; 6 is common; 9–12 if your income is irregular',
	current: 'Already saved',
	saving: 'You can add per month',
	rate: 'Interest on the fund',
	monthlyTotal: 'Essential costs / month',
	target: 'Emergency fund target',
	gap: 'Still to save',
	time: 'Fully funded in',
	done: 'You’re fully funded 🎉',
	never: 'Add a monthly amount to reach it',
	summary: 'Your target covers {months} months of {monthly} essentials. Saving {saving} a month, you’ll get there in {time}.',
	chartTitle: 'Building your emergency fund',
	balance: 'Fund balance',
	targetLine: 'Target',
	coverTitle: 'Targets for different levels of cover',
	coverCol: 'Months of cover',
	targetCol: 'Target',
	timeCol: 'Time to reach',
};

export type FundStrings = typeof en;
const STRINGS: Partial<Record<Locale, FundStrings>> = { en };
export const strings = (lang: Locale): FundStrings => STRINGS[lang] ?? en;
