/**
 * The visitor's country, read from the browser's language settings (e.g. en-GB → GB).
 * The site is static (no server to look at IPs), so this is the only signal — and the
 * privacy-friendly one. Used only to pick sensible defaults; the page and URL never change.
 */
import { CURRENCIES } from './currency';

const EURO = ['AT', 'BE', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK'];
const REGION_CURRENCY: Record<string, string> = {
	US: 'USD', GB: 'GBP', CA: 'CAD', AU: 'AUD', IN: 'INR', JP: 'JPY', CH: 'CHF', LI: 'CHF', BR: 'BRL', MX: 'MXN',
	...Object.fromEntries(EURO.map((c) => [c, 'EUR'])),
};

/** Two-letter region code, or null if the browser doesn't say. Prefers a tag in the page's language. */
export function userRegion(pageLang: string): string | null {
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
