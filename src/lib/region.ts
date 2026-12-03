/**
 * The visitor's country, read from the browser's language settings (e.g. en-GB → GB).
 * The site is static (no server to look at IPs), so this is the only signal — and the
 * privacy-friendly one. Used only to pick sensible defaults; the page and URL never change.
 */
import { CURRENCIES } from './currency';

const EURO = ['AT', 'BE', 'BG', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK'];
const REGION_CURRENCY: Record<string, string> = {
	US: 'USD', GB: 'GBP', CA: 'CAD', AU: 'AUD', IN: 'INR', JP: 'JPY', CH: 'CHF', LI: 'CHF', BR: 'BRL', MX: 'MXN', TW: 'TWD', HK: 'HKD', SG: 'SGD', CN: 'CNY', KR: 'KRW',
	...Object.fromEntries(EURO.map((c) => [c, 'EUR'])),
};

/** Two-letter region code, or null if the browser doesn't say. Prefers a tag in the page's language. */
export function userRegion(pageLang: string): string | null {
	pageLang = pageLang.split('-')[0]!.toLowerCase(); // zh-TW → zh
	try {
		const override = localStorage.getItem('money-tools:region');
		if (override) return override.toUpperCase();
	} catch {
		/* storage blocked */
	}
	const tags = (navigator.languages?.length ? navigator.languages : [navigator.language]).filter(Boolean);
	const regionOf = (tag: string) => {
		try {
			return new Intl.Locale(tag);
		} catch {
			return null;
		}
	};
	for (const t of tags) {
		const l = regionOf(t);
		if (l?.language === pageLang && l.region) return l.region;
	}
	for (const t of tags) {
		const l = regionOf(t);
		if (l?.region) return l.region;
	}
	return null;
}

/** The visitor's local currency, if it's one the calculators offer. */
export function regionalCurrency(pageLang: string): string | null {
	const region = userRegion(pageLang);
	const code = region ? REGION_CURRENCY[region] : undefined;
	return code && CURRENCIES.some((c) => c.code === code) ? code : null;
}

/**
 * Rough units per US dollar (late 2026), only to scale example amounts: a NT$ visitor should see
 * a NT$ 9,000,000 home, not NT$ 300,000. Never used in a calculation result.
 */
const PER_USD: Record<string, number> = {
	USD: 1, EUR: 0.86, GBP: 0.75, CAD: 1.38, AUD: 1.52, CHF: 0.8, INR: 88, JPY: 150, BRL: 5.4, MXN: 18.5, TWD: 31,
	HKD: 7.8, SGD: 1.3, CNY: 7.1, KRW: 1400,
};

/**
 * How much to multiply the page's example amounts by when the visitor's own currency replaces the
 * page's default one. Only ever scales up, into currencies counted in much bigger numbers (NT$, ¥, ₹, MX$):
 * between close currencies it would only add noise, and scaling down by exchange rate undershoots
 * (R$ 250,000 → € 40,000 is no Portuguese mortgage), so the page's own figures are kept.
 */
export function amountScale(from: string, to: string): number {
	const a = PER_USD[from];
	const b = PER_USD[to];
	if (!a || !b) return 1;
	const f = b / a;
	return f >= 3 ? f : 1;
}

/**
 * Same, for a page whose amounts were already multiplied by `pageScale` (NT$ pages, ×30, written
 * in dollar-sized numbers): rescale from that dollar base, which may also scale down (NT$ → US$).
 */
export function pageAmountScale(pageCurrency: string, to: string, pageScale: number): number {
	if (pageCurrency === to) return 1;
	return pageScale === 1 ? amountScale(pageCurrency, to) : amountScale('USD', to) / pageScale;
}

/** Scale an example amount and round it to two significant figures (2,325 → 2,300). */
export function scaleAmount(v: number, factor: number): number {
	if (factor === 1 || !v) return v;
	const x = v * factor;
	const p = 10 ** Math.max(0, Math.floor(Math.log10(Math.abs(x))) - 1);
	return Math.round(x / p) * p;
}
