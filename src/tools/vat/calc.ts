/** Add or remove VAT / GST / sales tax at any rate. */

export type Mode = 'add' | 'remove';

export interface VatResult {
	net: number;
	tax: number;
	gross: number;
}

export function vat(amount: number, rate: number, mode: Mode): VatResult {
	const r = rate / 100;
	if (mode === 'add') {
		const tax = amount * r;
		return { net: amount, tax, gross: amount + tax };
	}
	const net = amount / (1 + r);
	return { net, tax: amount - net, gross: amount };
}

/**
 * Standard rates (percent) as of 2026. Check your tax authority — rates change.
 * `tax` is the tax's own name in that country, so it isn't translated.
 */
export const PRESETS: { id: string; tax: string; rate: number }[] = [
	{ id: 'gb', tax: 'VAT', rate: 20 },
	{ id: 'de', tax: 'MwSt', rate: 19 },
	{ id: 'fr', tax: 'TVA', rate: 20 },
	{ id: 'it', tax: 'IVA', rate: 22 },
	{ id: 'es', tax: 'IVA', rate: 21 },
	{ id: 'nl', tax: 'BTW', rate: 21 },
	{ id: 'ie', tax: 'VAT', rate: 23 },
	{ id: 'se', tax: 'moms', rate: 25 },
	{ id: 'pt', tax: 'IVA', rate: 23 },
	{ id: 'ch', tax: 'MWST', rate: 8.1 },
	{ id: 'au', tax: 'GST', rate: 10 },
	{ id: 'nz', tax: 'GST', rate: 15 },
	{ id: 'ca', tax: 'GST', rate: 5 },
	{ id: 'jp', tax: '消費税', rate: 10 },
	{ id: 'sg', tax: 'GST', rate: 9 },
	{ id: 'tw', tax: '營業稅', rate: 5 },
	{ id: 'kr', tax: '부가세', rate: 10 },
	{ id: 'cn', tax: '增值税', rate: 13 },
	{ id: 'in', tax: 'GST', rate: 18 },
	{ id: 'mx', tax: 'IVA', rate: 16 },
];

/** Country name in the page's language, e.g. "Deutschland", "Allemagne", "Germany". */
export function countryName(id: string, lang: string): string {
	try {
		return new Intl.DisplayNames([lang], { type: 'region' }).of(id.toUpperCase()) ?? id.toUpperCase();
	} catch {
		return id.toUpperCase();
	}
}

/** Country picked by default for each site language. */
export const DEFAULT_COUNTRY: Record<string, string> = { en: 'gb', de: 'de', fr: 'fr', es: 'es', pt: 'pt', 'zh-tw': 'tw' };

export const presetLabel = (p: { id: string; tax: string; rate: number }, lang: string) =>
	`${countryName(p.id, lang)} — ${p.tax} ${new Intl.NumberFormat(lang).format(p.rate)}%`;
