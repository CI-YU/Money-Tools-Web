import type { Locale } from '../../i18n/locales';

const en = {
	mode: 'I know the cost and the…',
	modePrice: 'Selling price',
	modeMargin: 'Margin I want',
	modeMarkup: 'Markup I want',
	cost: 'Cost',
	costHint: 'What the product or service costs you',
	price: 'Selling price',
	margin: 'Target margin',
	markup: 'Target markup',
	profit: 'Profit',
	marginOut: 'Margin',
	markupOut: 'Markup',
	priceOut: 'Selling price',
	invalidMargin: 'A margin must be below 100% — the price can’t be all profit.',
	summary: 'Selling at {price} with a cost of {cost} leaves {profit} profit: a {margin} margin, or a {markup} markup.',
	loss: 'This price is below cost — you lose {loss} on every sale.',
	tableTitle: 'Margin ↔ markup conversion',
	marginCol: 'Margin',
	markupCol: 'Markup',
	priceCol: 'Price for your cost',
};

export type MarginStrings = typeof en;
const STRINGS: Partial<Record<Locale, MarginStrings>> = { en };
export const strings = (lang: Locale): MarginStrings => STRINGS[lang] ?? en;
