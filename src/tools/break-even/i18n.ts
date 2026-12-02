import type { Locale } from '../../i18n/locales';

const en = {
	fixed: 'Fixed costs per month',
	fixedHint: 'Rent, salaries, software, insurance — costs that don’t change with sales',
	price: 'Price per unit',
	priceHint: 'Per product, client, session or hour',
	variable: 'Variable cost per unit',
	variableHint: 'Materials, shipping, payment fees, commissions',
	target: 'Target monthly profit',
	units: 'Break-even units / month',
	revenue: 'Break-even revenue / month',
	contribution: 'Contribution per unit',
	unitsTarget: 'Units for your target profit',
	summary: 'Each sale contributes {contribution} ({margin} of the price) toward fixed costs. You need {units} units ({revenue}) a month to break even, and {unitsTarget} units ({revenueTarget}) to make {target} profit.',
	impossible: 'The price doesn’t cover the variable cost, so more sales mean bigger losses. Raise the price or cut variable costs.',
	chartTitle: 'Revenue vs total costs',
	revenueLine: 'Revenue',
	costLine: 'Total costs',
	unitsAxis: 'Units',
	priceTitle: 'Break-even at other prices',
	priceCol: 'Price',
	unitsCol: 'Break-even units',
};

export type BreakEvenStrings = typeof en;
const STRINGS: Partial<Record<Locale, BreakEvenStrings>> = { en };
export const strings = (lang: Locale): BreakEvenStrings => STRINGS[lang] ?? en;
