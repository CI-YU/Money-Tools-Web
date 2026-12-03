import { enabledLocales, type Locale } from '../i18n/locales';

export type Category = 'personal-finance' | 'freelance' | 'tax';

export const CATEGORIES: Category[] = ['personal-finance', 'freelance', 'tax'];


export interface ToolLocaleMeta {
	slug: string;
	/** H1 + <title> */
	title: string;
	/** Short label for cards and nav */
	name: string;
	/** Meta description, ~150 chars */
	description: string;
}

/** Shape of ./meta/<lang>.ts — one file per language. */
export interface LocaleMeta {
	categories: Record<Category, string>;
	tools: Record<string, ToolLocaleMeta>;
}

interface ToolBase {
	id: string;
	category: Category;
	/** SVG path data (24px grid, 2px round stroke) for the tool's card icon */
	icon: string;
	updated: string;
	/** Other tool ids to suggest under this one */
	related?: string[];
}

export interface ToolEntry extends ToolBase {
	locales: Partial<Record<Locale, ToolLocaleMeta>>;
}

const metaFiles = import.meta.glob<{ default: LocaleMeta }>('./meta/*.ts', { eager: true });
const META = Object.fromEntries(Object.entries(metaFiles).map(([path, mod]) => [path.slice(7, -3), mod.default])) as Partial<Record<Locale, LocaleMeta>>;

/** URL segment for a category in each locale. */
export const CATEGORY_SLUGS = Object.fromEntries(
	(['personal-finance', 'freelance', 'tax'] as Category[]).map((c) => [
		c,
		Object.fromEntries(Object.entries(META).map(([lang, m]) => [lang, m!.categories[c]])),
	]),
) as Record<Category, Partial<Record<Locale, string>>>;

const BASE: ToolBase[] = [
	{
		id: 'compound-interest',
		category: 'personal-finance',
		icon: 'M3 17l6-6 4 4 8-8M14 7h7v7',
		updated: '2026-12-01',
		related: ['fire', 'mortgage-overpayment', 'rent-vs-buy'],
	},
	{
		id: 'mortgage-overpayment',
		category: 'personal-finance',
		icon: 'M3 10.5 12 3l9 7.5V21H3zM9 21v-6h6v6',
		updated: '2026-12-03',
		related: ['mortgage-affordability', 'rent-vs-buy', 'debt-payoff', 'compound-interest'],
	},
	{
		id: 'rent-vs-buy',
		category: 'personal-finance',
		icon: 'M7.5 19a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM10 13l10-10M16 7l3 3M13.5 9.5l2 2',
		updated: '2026-12-03',
		related: ['mortgage-affordability', 'mortgage-overpayment', 'compound-interest', 'fire'],
	},
	{
		id: 'mortgage-affordability',
		category: 'personal-finance',
		icon: 'M3 10.5 12 3l9 7.5V21H3zM12 17v-5M9.5 14.5 12 12l2.5 2.5',
		updated: '2026-12-03',
		related: ['mortgage-overpayment', 'rent-vs-buy', 'loan-payment'],
	},
	{
		id: 'investment-return',
		category: 'personal-finance',
		icon: 'M3 20h18M6 16l4-5 3 3 5-7M15 7h3v3',
		updated: '2026-12-03',
		related: ['compound-interest', 'inflation', 'retirement'],
	},
	{
		id: 'refinance',
		category: 'personal-finance',
		icon: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4',
		updated: '2026-12-03',
		related: ['mortgage-overpayment', 'loan-payment', 'mortgage-affordability'],
	},
	{
		id: 'withdrawal',
		category: 'personal-finance',
		icon: 'M12 3v12M7 10l5 5 5-5M4 21h16',
		updated: '2026-12-03',
		related: ['retirement', 'fire', 'inflation'],
	},
	{
		id: 'budget',
		category: 'personal-finance',
		icon: 'M12 3a9 9 0 1 0 9 9h-9zM15 3.5A9 9 0 0 1 20.5 9H15z',
		updated: '2026-12-03',
		related: ['emergency-fund', 'savings-goal', 'debt-payoff'],
	},
	{
		id: 'net-worth',
		category: 'personal-finance',
		icon: 'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8',
		updated: '2026-12-03',
		related: ['fire', 'debt-payoff', 'investment-return'],
	},
	{
		id: 'debt-to-income',
		category: 'personal-finance',
		icon: 'M4 20h16M7 20V10M12 20V4M17 20v-7',
		updated: '2026-12-03',
		related: ['mortgage-affordability', 'debt-payoff', 'loan-payment'],
	},
	{
		id: 'pay-raise',
		category: 'personal-finance',
		icon: 'M12 20V4M6 10l6-6 6 6M4 20h16',
		updated: '2026-12-03',
		related: ['salary-hourly', 'inflation', 'budget'],
	},
	{
		id: 'fire',
		category: 'personal-finance',
		icon: 'M12 3c.5 3 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.3-4 2.6-5 .2 1.6 1 2.6 2.4 3C12 8.5 11 6 12 3z',
		updated: '2026-12-03',
		related: ['compound-interest', 'freelance-hourly-rate', 'debt-payoff'],
	},
	{
		id: 'debt-payoff',
		category: 'personal-finance',
		icon: 'M4 6h16M4 12h11M4 18h6M17 15l2 2 3-4',
		updated: '2026-12-03',
		related: ['loan-payment', 'mortgage-overpayment', 'savings-goal'],
	},
	{
		id: 'freelance-hourly-rate',
		category: 'freelance',
		icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
		updated: '2026-12-03',
		related: ['profit-margin', 'vat', 'salary-hourly'],
	},
	{
		id: 'loan-payment',
		category: 'personal-finance',
		icon: 'M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18',
		updated: '2026-12-03',
		related: ['car-loan', 'debt-payoff', 'mortgage-overpayment'],
	},
	{
		id: 'car-loan',
		category: 'personal-finance',
		icon: 'M5 17H3v-5l2.5-5h13l2.5 5v5h-2M9 17h6M7 17a2 2 0 1 0 0 .01M17 17a2 2 0 1 0 0 .01M3.5 12h17',
		updated: '2026-12-03',
		related: ['loan-payment', 'savings-goal', 'debt-payoff'],
	},
	{
		id: 'savings-goal',
		category: 'personal-finance',
		icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
		updated: '2026-12-03',
		related: ['compound-interest', 'fire', 'car-loan'],
	},
	{
		id: 'salary-hourly',
		category: 'personal-finance',
		icon: 'M3 6h18v12H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 9v.01M18 15v.01',
		updated: '2026-12-03',
		related: ['freelance-hourly-rate', 'fire', 'savings-goal'],
	},
	{
		id: 'profit-margin',
		category: 'freelance',
		icon: 'M19 5 5 19M7 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
		updated: '2026-12-03',
		related: ['freelance-hourly-rate', 'vat', 'salary-hourly'],
	},
	{
		id: 'vat',
		category: 'tax',
		icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',
		updated: '2026-12-03',
		related: ['profit-margin', 'freelance-hourly-rate', 'salary-hourly'],
	},
	{
		id: 'credit-card-payoff',
		category: 'personal-finance',
		icon: 'M3 5h18v14H3zM3 10h18M7 15h4',
		updated: '2026-12-04',
		related: ['debt-payoff', 'loan-payment', 'emergency-fund'],
	},
	{
		id: 'retirement',
		category: 'personal-finance',
		icon: 'M3 19h18M7 19a5 5 0 0 1 10 0M12 4v3M4.9 9.9l1.4 1.4M19.1 9.9l-1.4 1.4',
		updated: '2026-12-04',
		related: ['fire', 'compound-interest', 'inflation'],
	},
	{
		id: 'inflation',
		category: 'personal-finance',
		icon: 'M3 12V3h9l9 9-9 9zM7.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
		updated: '2026-12-04',
		related: ['retirement', 'savings-goal', 'compound-interest'],
	},
	{
		id: 'emergency-fund',
		category: 'personal-finance',
		icon: 'M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6zM12 8v6M9 11h6',
		updated: '2026-12-04',
		related: ['savings-goal', 'credit-card-payoff', 'debt-payoff'],
	},
	{
		id: 'break-even',
		category: 'freelance',
		icon: 'M4 19 20 5M4 12h16M3 21h18',
		updated: '2026-12-04',
		related: ['profit-margin', 'freelance-hourly-rate', 'vat'],
	},
	{
		id: 'invoice-generator',
		category: 'freelance',
		icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
		updated: '2026-12-04',
		related: ['freelance-hourly-rate', 'vat', 'profit-margin'],
	},
];

export const TOOLS: ToolEntry[] = BASE.map((tool) => ({
	...tool,
	locales: Object.fromEntries(
		Object.entries(META)
			.filter(([, m]) => m!.tools[tool.id])
			.map(([lang, m]) => [lang, m!.tools[tool.id]!]),
	) as Partial<Record<Locale, ToolLocaleMeta>>,
}));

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
