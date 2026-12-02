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
	/** Emoji/icon text for cards */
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
		icon: '📈',
		updated: '2026-12-01',
		related: ['fire', 'mortgage-overpayment', 'rent-vs-buy'],
	},
	{
		id: 'mortgage-overpayment',
		category: 'personal-finance',
		icon: '🏠',
		updated: '2026-12-03',
		related: ['rent-vs-buy', 'debt-payoff', 'compound-interest'],
	},
	{
		id: 'rent-vs-buy',
		category: 'personal-finance',
		icon: '🔑',
		updated: '2026-12-03',
		related: ['mortgage-overpayment', 'compound-interest', 'fire'],
	},
	{
		id: 'fire',
		category: 'personal-finance',
		icon: '🔥',
		updated: '2026-12-03',
		related: ['compound-interest', 'freelance-hourly-rate', 'debt-payoff'],
	},
	{
		id: 'debt-payoff',
		category: 'personal-finance',
		icon: '💳',
		updated: '2026-12-03',
		related: ['loan-payment', 'mortgage-overpayment', 'savings-goal'],
	},
	{
		id: 'freelance-hourly-rate',
		category: 'freelance',
		icon: '🧮',
		updated: '2026-12-03',
		related: ['profit-margin', 'vat', 'salary-hourly'],
	},
	{
		id: 'loan-payment',
		category: 'personal-finance',
		icon: '🏦',
		updated: '2026-12-03',
		related: ['car-loan', 'debt-payoff', 'mortgage-overpayment'],
	},
	{
		id: 'car-loan',
		category: 'personal-finance',
		icon: '🚗',
		updated: '2026-12-03',
		related: ['loan-payment', 'savings-goal', 'debt-payoff'],
	},
	{
		id: 'savings-goal',
		category: 'personal-finance',
		icon: '🎯',
		updated: '2026-12-03',
		related: ['compound-interest', 'fire', 'car-loan'],
	},
	{
		id: 'salary-hourly',
		category: 'personal-finance',
		icon: '⏱️',
		updated: '2026-12-03',
		related: ['freelance-hourly-rate', 'fire', 'savings-goal'],
	},
	{
		id: 'profit-margin',
		category: 'freelance',
		icon: '📊',
		updated: '2026-12-03',
		related: ['freelance-hourly-rate', 'vat', 'salary-hourly'],
	},
	{
		id: 'vat',
		category: 'tax',
		icon: '🧾',
		updated: '2026-12-03',
		related: ['profit-margin', 'freelance-hourly-rate', 'salary-hourly'],
	},
	{
		id: 'credit-card-payoff',
		category: 'personal-finance',
		icon: '💳',
		updated: '2026-12-04',
		related: ['debt-payoff', 'loan-payment', 'emergency-fund'],
	},
	{
		id: 'retirement',
		category: 'personal-finance',
		icon: '🏖️',
		updated: '2026-12-04',
		related: ['fire', 'compound-interest', 'inflation'],
	},
	{
		id: 'inflation',
		category: 'personal-finance',
		icon: '📉',
		updated: '2026-12-04',
		related: ['retirement', 'savings-goal', 'compound-interest'],
	},
	{
		id: 'emergency-fund',
		category: 'personal-finance',
		icon: '🛟',
		updated: '2026-12-04',
		related: ['savings-goal', 'credit-card-payoff', 'debt-payoff'],
	},
	{
		id: 'break-even',
		category: 'freelance',
		icon: '⚖️',
		updated: '2026-12-04',
		related: ['profit-margin', 'freelance-hourly-rate', 'vat'],
	},
	{
		id: 'invoice-generator',
		category: 'freelance',
		icon: '📄',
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
