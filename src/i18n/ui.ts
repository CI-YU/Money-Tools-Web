import type { Locale } from './locales';

const en = {
	tagline: 'Free, private calculators for your money and your freelance business.',
	homeTitle: 'Free Personal Finance & Freelance Calculators',
	homeDescription:
		'Free calculators for compound interest, mortgages, retirement, taxes and freelance pricing. Everything runs in your browser — nothing you type is uploaded.',
	homeIntro:
		'Clear, fast calculators for everyday money decisions. Every tool runs entirely in your browser: the numbers you enter never leave your device.',
	allTools: 'All tools',
	tools: 'tools',
	home: 'Home',
	about: 'About',
	privacy: 'Privacy Policy',
	terms: 'Terms of Use',
	contact: 'Contact',
	relatedTools: 'Related tools',
	faq: 'Frequently asked questions',
	lastUpdated: 'Last updated',
	advertisement: 'Advertisement',
	privacyBadge: 'Runs in your browser · nothing is uploaded',
	disclaimer:
		'The results are estimates for educational purposes only and are not financial, tax or legal advice. Check important decisions with a qualified professional.',
	footerNote: 'Made by',
	notFoundTitle: 'Page not found',
	notFoundBody: 'That page doesn’t exist (or moved). Try one of the tools below.',
	categories: {
		'personal-finance': {
			name: 'Personal finance',
			description: 'Savings, interest, mortgages, debt and retirement.',
		},
		freelance: {
			name: 'Freelance & small business',
			description: 'Rates, fees, invoices and profit for independent workers.',
		},
		tax: {
			name: 'Tax',
			description: 'Take-home pay, VAT and income tax estimates by country.',
		},
	},
};

export type UIStrings = typeof en;

export const UI: Partial<Record<Locale, UIStrings>> & { en: UIStrings } = { en };

export const t = (lang: Locale): UIStrings => UI[lang] ?? UI.en;
