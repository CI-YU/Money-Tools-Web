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
] as const;

export type Currency = (typeof CURRENCIES)[number];

export const DEFAULT_CURRENCY: Record<string, string> = { en: 'USD', de: 'EUR', es: 'EUR', fr: 'EUR', pt: 'BRL' };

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

export function makeFormatter(code: string): Fmt {
	const locale = CURRENCIES.find((c) => c.code === code)?.locale ?? 'en-US';
	const money = new Intl.NumberFormat(locale, { style: 'currency', currency: code, maximumFractionDigits: 0 });
	const money2 = new Intl.NumberFormat(locale, { style: 'currency', currency: code, minimumFractionDigits: 2, maximumFractionDigits: 2 });
	const compact = new Intl.NumberFormat(locale, { style: 'currency', currency: code, notation: 'compact', maximumFractionDigits: 1 });
	const symbol = money.formatToParts(0).find((p) => p.type === 'currency')?.value ?? code;
	return {
		code,
		locale,
		symbol,
		money: (n) => money.format(n),
		money2: (n) => money2.format(n),
		compact: (n) => compact.format(n),
		pct: (n, digits = 1) => `${new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(n)}%`,
		num: (n, digits = 1) => new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(n),
	};
}
