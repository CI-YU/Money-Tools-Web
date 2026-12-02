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
		related: [],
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
