/** Currencies offered in calculator pickers, with the Intl locale used to format them. */
export const CURRENCIES = [
	{ code: 'USD', locale: 'en-US' },
	{ code: 'EUR', locale: 'de-DE' },
	{ code: 'GBP', locale: 'en-GB' },
	{ code: 'CAD', locale: 'en-CA' },
	{ code: 'AUD', locale: 'en-AU' },
	{ code: 'INR', locale: 'en-IN' },
	{ code: 'JPY', locale: 'ja-JP' },
	{ code: 'CHF', locale: 'de-CH' },
	{ code: 'BRL', locale: 'pt-BR' },
	{ code: 'MXN', locale: 'es-MX' },
	// en-US style shows "NT$", which can't be mistaken for US dollars (zh-TW shows a bare "$").
	{ code: 'TWD', locale: 'en-US' },
	// Same reasoning: HK$, SGD, CN¥ and ₩ stay unambiguous next to $ and ¥.
	{ code: 'HKD', locale: 'en-US' },
	{ code: 'SGD', locale: 'en-US' },
	{ code: 'CNY', locale: 'en-US' },
	{ code: 'KRW', locale: 'en-US' },
] as const;

export type Currency = (typeof CURRENCIES)[number];

export const DEFAULT_CURRENCY: Record<string, string> = { en: 'USD', de: 'EUR', es: 'EUR', fr: 'EUR', pt: 'BRL', 'zh-tw': 'TWD' };

/**
 * Example amounts in the calculators are written once, in dollar/euro-sized numbers. A page whose
 * default currency is counted in much bigger numbers multiplies them (NT$ ≈ 30 × US$).
 */
export const AMOUNT_SCALE: Record<string, number> = { 'zh-tw': 30 };

export interface Fmt {
	code: string;
	locale: string;
	symbol: string;
	money: (n: number) => string;
	/** Money with cents, for small amounts like hourly rates */
	money2: (n: number) => string;
	compact: (n: number) => string;
	pct: (n: number, digits?: number) => string;
	num: (n: number, digits?: number) => string;
}

/** On non-English pages numbers follow the reader's language (10 000 € in French, 10.000 € in German). */
const PAGE_LOCALE: Record<string, string> = { de: 'de-DE', es: 'es-ES', fr: 'fr-FR', pt: 'pt-BR', 'zh-tw': 'zh-TW' };

export function makeFormatter(code: string, lang?: string): Fmt {
	lang = lang?.toLowerCase(); // <html lang="zh-TW"> → zh-tw
	const own = CURRENCIES.find((c) => c.code === code)?.locale ?? 'en-US';
	const page = lang ? PAGE_LOCALE[lang] : undefined;
	// A currency whose home locale speaks the page's language keeps its local style
	// (MXN on a Spanish page → $16.00, CHF on a German page → CHF 8.10).
	const locale = !page
		? own
		: own.split('-')[0] === lang || (lang === 'zh-tw' && code === 'TWD')
			? own
			: lang === 'pt' && code === 'EUR'
				? 'pt-PT'
				: lang === 'fr' && code === 'CAD'
					? 'fr-CA'
					: lang === 'fr' && code === 'CHF'
						? 'fr-CH'
						: page;
	const money = new Intl.NumberFormat(locale, { style: 'currency', currency: code, maximumFractionDigits: 0 });
	// Cents where the currency has them: ¥ and ₩ have no minor unit, so never "₩140,000.00".
	const minor = new Intl.NumberFormat('en', { style: 'currency', currency: code }).resolvedOptions().maximumFractionDigits ?? 2;
	const money2 = new Intl.NumberFormat(locale, { style: 'currency', currency: code, minimumFractionDigits: minor, maximumFractionDigits: minor });
	const compact = new Intl.NumberFormat(locale, { style: 'currency', currency: code, notation: 'compact', maximumFractionDigits: 1 });
	const symbol = money.formatToParts(0).find((p) => p.type === 'currency')?.value ?? code;
	return {
		code,
		locale,
		symbol,
		money: (n) => money.format(n),
		money2: (n) => money2.format(n),
		compact: (n) => compact.format(n),
		pct: (n, digits = 1) => new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: digits }).format(n / 100),
		num: (n, digits = 1) => new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(n),
	};
}
