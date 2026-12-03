/**
 * Site-wide settings. Values that differ per deployment come from PUBLIC_* env vars
 * (see .env.example) so the same code can run on staging and production.
 */
const env = import.meta.env;

export const SITE = {
	name: 'Money Tools',
	/** Shown in titles: "<page> | <titleSuffix>" */
	titleSuffix: 'Money Tools',
	author: 'CI-YU',
	authorUrl: 'https://www.ci-yu.top/',
	github: 'https://github.com/CI-YU',
	url: (env.PUBLIC_SITE_URL || 'https://money.ci-yu.top').replace(/\/$/, ''),
	/** GA4 measurement IDs are public (they appear in page HTML), so the default lives here. Loaded only in production builds. */
	ga4Id: env.PUBLIC_GA4_ID || 'G-JKNP8S5FSK',
	/** AdSense publisher ID (public: it appears in page HTML and ads.txt). */
	adsenseClient: env.PUBLIC_ADSENSE_CLIENT || 'ca-pub-9244396601307203',
	gscVerification: env.PUBLIC_GSC_VERIFICATION || '',
	contactEmail: env.PUBLIC_CONTACT_EMAIL || 'a5678bill@gmail.com',
	/** Date shown on legal pages. Update when you change them. */
	legalUpdated: '2026-12-01',
} as const;

/** Countries where GA4/Ads consent defaults to "denied" until the CMP gets consent (EEA + UK + CH). */
export const CONSENT_REQUIRED_REGIONS = [
	'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE',
	'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
	'GB', 'CH',
];
