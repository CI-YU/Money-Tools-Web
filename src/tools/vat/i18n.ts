import type { Locale } from '../../i18n/locales';

const en = {
	amount: 'Amount',
	mode: 'I want to',
	add: 'Add VAT (price is net)',
	remove: 'Remove VAT (price includes VAT)',
	country: 'Country / rate',
	custom: 'Custom rate',
	rate: 'VAT / GST rate',
	net: 'Net (excl. VAT)',
	tax: 'VAT amount',
	gross: 'Gross (incl. VAT)',
	formulaAdd: 'Gross = {net} × (1 + {rate}) = {gross}',
	formulaRemove: 'Net = {gross} ÷ (1 + {rate}) = {net}',
	othersTitle: 'The same amount at other countries’ standard rates',
	countryCol: 'Country',
	rateCol: 'Rate',
	ratesNote: 'Standard rates as of 2026. Many countries also have reduced rates for food, books, transport and more — check your tax authority.',
};

export type VatStrings = typeof en;
const STRINGS: Partial<Record<Locale, VatStrings>> = { en };
export const strings = (lang: Locale): VatStrings => STRINGS[lang] ?? en;
