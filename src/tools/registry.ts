import { enabledLocales, type Locale } from '../i18n/locales';

export type Category = 'personal-finance' | 'freelance' | 'tax';

export const CATEGORIES: Category[] = ['personal-finance', 'freelance', 'tax'];

/** URL segment for a category in each locale (translate for SEO when adding a locale). */
export const CATEGORY_SLUGS: Record<Category, Partial<Record<Locale, string>>> = {
	'personal-finance': { en: 'personal-finance' },
	freelance: { en: 'freelance' },
	tax: { en: 'tax' },
};

export interface ToolLocaleMeta {
	slug: string;
	/** H1 + <title> */
	title: string;
	/** Short label for cards and nav */
	name: string;
	/** Meta description, ~150 chars */
	description: string;
}

export interface ToolEntry {
	id: string;
	category: Category;
	/** Emoji/icon text for cards */
	icon: string;
	updated: string;
	locales: Partial<Record<Locale, ToolLocaleMeta>>;
	/** Other tool ids to suggest under this one */
	related?: string[];
}

export const TOOLS: ToolEntry[] = [
	{
		id: 'compound-interest',
		category: 'personal-finance',
		icon: '📈',
		updated: '2026-12-01',
		related: ['fire', 'mortgage-overpayment', 'rent-vs-buy'],
		locales: {
			en: {
				slug: 'compound-interest-calculator',
				title: 'Compound Interest Calculator',
				name: 'Compound interest',
				description:
					'Free compound interest calculator with monthly contributions, compounding frequency and inflation. See your balance year by year — runs privately in your browser.',
			},
		},
	},
	{
		id: 'mortgage-overpayment',
		category: 'personal-finance',
		icon: '🏠',
		updated: '2026-12-03',
		related: ['rent-vs-buy', 'debt-payoff', 'compound-interest'],
		locales: {
			en: {
				slug: 'mortgage-overpayment-calculator',
				title: 'Mortgage Overpayment Calculator',
				name: 'Mortgage overpayment',
				description:
					'See how much interest and time you save by overpaying your mortgage monthly, yearly or with a lump sum. Free, private, works with any currency.',
			},
		},
	},
	{
		id: 'rent-vs-buy',
		category: 'personal-finance',
		icon: '🔑',
		updated: '2026-12-03',
		related: ['mortgage-overpayment', 'compound-interest', 'fire'],
		locales: {
			en: {
				slug: 'rent-vs-buy-calculator',
				title: 'Rent vs Buy Calculator',
				name: 'Rent vs buy',
				description:
					'Should you rent or buy a home? Compare net worth over time with mortgage, taxes, maintenance, buying and selling costs, and investment returns.',
			},
		},
	},
	{
		id: 'fire',
		category: 'personal-finance',
		icon: '🔥',
		updated: '2026-12-03',
		related: ['compound-interest', 'freelance-hourly-rate', 'debt-payoff'],
		locales: {
			en: {
				slug: 'fire-calculator',
				title: 'FIRE Calculator: When Can I Retire Early?',
				name: 'FIRE / early retirement',
				description:
					'Find your FIRE number and how many years until financial independence based on income, spending, savings and the 4% rule. Free and private.',
			},
		},
	},
	{
		id: 'debt-payoff',
		category: 'personal-finance',
		icon: '💳',
		updated: '2026-12-03',
		related: ['loan-payment', 'mortgage-overpayment', 'savings-goal'],
		locales: {
			en: {
				slug: 'debt-payoff-calculator',
				title: 'Debt Payoff Calculator: Snowball vs Avalanche',
				name: 'Debt payoff planner',
				description:
					'Plan your way out of credit card and loan debt. Compare debt snowball vs avalanche, see your debt-free date and the interest you save.',
			},
		},
	},
	{
		id: 'freelance-hourly-rate',
		category: 'freelance',
		icon: '🧮',
		updated: '2026-12-03',
		related: ['profit-margin', 'vat', 'salary-hourly'],
		locales: {
			en: {
				slug: 'hourly-rate-calculator',
				title: 'Freelance Hourly Rate Calculator',
				name: 'Freelance hourly rate',
				description:
					'Work out the minimum hourly and day rate to charge as a freelancer or contractor, from your target take-home pay, tax, expenses, time off and billable hours.',
			},
		},
	},
	{
		id: 'loan-payment',
		category: 'personal-finance',
		icon: '🏦',
		updated: '2026-12-03',
		related: ['car-loan', 'debt-payoff', 'mortgage-overpayment'],
		locales: {
			en: {
				slug: 'loan-calculator',
				title: 'Loan Payment Calculator',
				name: 'Loan payment',
				description:
					'Calculate the monthly payment, total interest and amortization schedule for any fixed-rate loan — personal, student or business. Free and private.',
			},
		},
	},
	{
		id: 'car-loan',
		category: 'personal-finance',
		icon: '🚗',
		updated: '2026-12-03',
		related: ['loan-payment', 'savings-goal', 'debt-payoff'],
		locales: {
			en: {
				slug: 'car-loan-calculator',
				title: 'Car Loan Calculator',
				name: 'Car loan',
				description:
					'Estimate your monthly car payment with down payment, trade-in, sales tax and fees, and compare 24 to 84-month loan terms side by side.',
			},
		},
	},
	{
		id: 'savings-goal',
		category: 'personal-finance',
		icon: '🎯',
		updated: '2026-12-03',
		related: ['compound-interest', 'fire', 'car-loan'],
		locales: {
			en: {
				slug: 'savings-goal-calculator',
				title: 'Savings Goal Calculator',
				name: 'Savings goal',
				description:
					'How much do you need to save each month to reach your goal? Includes current savings and interest, with a month-by-month chart.',
			},
		},
	},
	{
		id: 'salary-hourly',
		category: 'personal-finance',
		icon: '⏱️',
		updated: '2026-12-03',
		related: ['freelance-hourly-rate', 'fire', 'savings-goal'],
		locales: {
			en: {
				slug: 'salary-to-hourly-calculator',
				title: 'Salary to Hourly Calculator',
				name: 'Salary ↔ hourly',
				description:
					'Convert pay between hourly, daily, weekly, biweekly, monthly and yearly. Adjust hours per week and paid weeks to match your job.',
			},
		},
	},
	{
		id: 'profit-margin',
		category: 'freelance',
		icon: '📊',
		updated: '2026-12-03',
		related: ['freelance-hourly-rate', 'vat', 'salary-hourly'],
		locales: {
			en: {
				slug: 'profit-margin-calculator',
				title: 'Profit Margin & Markup Calculator',
				name: 'Margin & markup',
				description:
					'Calculate profit margin and markup from cost and price, or find the price for a target margin. Includes a margin-to-markup conversion table.',
			},
		},
	},
	{
		id: 'vat',
		category: 'tax',
		icon: '🧾',
		updated: '2026-12-03',
		related: ['profit-margin', 'freelance-hourly-rate', 'salary-hourly'],
		locales: {
			en: {
				slug: 'vat-calculator',
				title: 'VAT Calculator: Add or Remove VAT',
				name: 'VAT / GST',
				description:
					'Add or remove VAT or GST at any rate, with standard rates for the UK, EU countries, Australia, Canada, Japan, Singapore, India and more.',
			},
		},
	},
	{
		id: 'credit-card-payoff',
		category: 'personal-finance',
		icon: '💳',
		updated: '2026-12-04',
		related: ['debt-payoff', 'loan-payment', 'emergency-fund'],
		locales: {
			en: {
				slug: 'credit-card-payoff-calculator',
				title: 'Credit Card Payoff Calculator',
				name: 'Credit card payoff',
				description:
					'See how long it takes to pay off a credit card and the interest you pay, with a fixed payment or target date, compared with minimum payments.',
			},
		},
	},
	{
		id: 'retirement',
		category: 'personal-finance',
		icon: '🏖️',
		updated: '2026-12-04',
		related: ['fire', 'compound-interest', 'inflation'],
		locales: {
			en: {
				slug: 'retirement-calculator',
				title: 'Retirement Savings Calculator',
				name: 'Retirement savings',
				description:
					'Project your retirement savings and the yearly income they could provide, in future money and today’s money, with contributions, returns and inflation.',
			},
		},
	},
	{
		id: 'inflation',
		category: 'personal-finance',
		icon: '📉',
		updated: '2026-12-04',
		related: ['retirement', 'savings-goal', 'compound-interest'],
		locales: {
			en: {
				slug: 'inflation-calculator',
				title: 'Inflation Calculator: Future Cost & Purchasing Power',
				name: 'Inflation',
				description:
					'See what today’s prices will cost in the future and how inflation erodes the purchasing power of cash, plus your real return after inflation.',
			},
		},
	},
	{
		id: 'emergency-fund',
		category: 'personal-finance',
		icon: '🛟',
		updated: '2026-12-04',
		related: ['savings-goal', 'credit-card-payoff', 'debt-payoff'],
		locales: {
			en: {
				slug: 'emergency-fund-calculator',
				title: 'Emergency Fund Calculator',
				name: 'Emergency fund',
				description:
					'How big should your emergency fund be? Add up essential monthly costs, choose months of cover and see how long it takes to build.',
			},
		},
	},
	{
		id: 'break-even',
		category: 'freelance',
		icon: '⚖️',
		updated: '2026-12-04',
		related: ['profit-margin', 'freelance-hourly-rate', 'vat'],
		locales: {
			en: {
				slug: 'break-even-calculator',
				title: 'Break-Even Calculator',
				name: 'Break-even',
				description:
					'Find the units and revenue you need each month to cover fixed and variable costs, and how many sales hit your profit target.',
			},
		},
	},
	{
		id: 'invoice-generator',
		category: 'freelance',
		icon: '📄',
		updated: '2026-12-04',
		related: ['freelance-hourly-rate', 'vat', 'profit-margin'],
		locales: {
			en: {
				slug: 'invoice-generator',
				title: 'Free Invoice Generator (PDF)',
				name: 'Invoice generator',
				description:
					'Create a professional invoice in your browser and save it as a PDF. Line items, tax and discount — no sign-up, nothing uploaded.',
			},
		},
	},
];

export const toolsFor = (lang: Locale) => TOOLS.filter((tool) => tool.locales[lang]);

export const toolsInCategory = (lang: Locale, category: Category) =>
	toolsFor(lang).filter((tool) => tool.category === category);

/** Categories that have at least one tool in this locale (empty ones are not published). */
export const activeCategories = (lang: Locale) =>
	CATEGORIES.filter((c) => toolsInCategory(lang, c).length > 0 && CATEGORY_SLUGS[c][lang]);

export const categoryPath = (lang: Locale, category: Category) =>
	`/${lang}/${CATEGORY_SLUGS[category][lang]}/`;

export const toolPath = (lang: Locale, tool: ToolEntry) => {
	const meta = tool.locales[lang];
	if (!meta) throw new Error(`Tool ${tool.id} has no ${lang} locale`);
	return `${categoryPath(lang, tool.category)}${meta.slug}/`;
};

export const toolById = (id: string) => TOOLS.find((tool) => tool.id === id);

/** Related tools: explicit list first, then others in the same category. */
export const relatedTools = (lang: Locale, tool: ToolEntry, limit = 6) => {
	const explicit = (tool.related ?? []).map(toolById).filter((t): t is ToolEntry => !!t?.locales[lang]);
	const sameCategory = toolsInCategory(lang, tool.category).filter(
		(t) => t.id !== tool.id && !explicit.includes(t),
	);
	return [...explicit, ...sameCategory].slice(0, limit);
};

/** hreflang alternates: this tool in every enabled locale it has content for. */
export const enabledToolAlternates = (tool: ToolEntry) =>
	enabledLocales()
		.filter((l) => tool.locales[l] && CATEGORY_SLUGS[tool.category][l])
		.map((l) => ({ lang: l, path: toolPath(l, tool) }));
