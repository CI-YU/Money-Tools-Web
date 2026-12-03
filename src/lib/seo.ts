import { SITE } from '../config/site';

export interface Crumb {
	name: string;
	path: string;
}

export const breadcrumbLd = (items: Crumb[]) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: items.map((item, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name: item.name,
		item: `${SITE.url}${item.path}`,
	})),
});

export interface FaqItem {
	q: string;
	a: string;
}

export const faqLd = (items: FaqItem[]) => ({
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: items.map((item) => ({
		'@type': 'Question',
		name: item.q,
		acceptedAnswer: { '@type': 'Answer', text: item.a },
	})),
});

export const webAppLd = (opts: { name: string; description: string; path: string; lang: string; updated?: string; image?: string }) => ({
	'@context': 'https://schema.org',
	'@type': 'WebApplication',
	name: opts.name,
	description: opts.description,
	url: `${SITE.url}${opts.path}`,
	inLanguage: opts.lang,
	...(opts.updated ? { dateModified: opts.updated } : {}),
	...(opts.image ? { image: `${SITE.url}${opts.image}` } : {}),
	publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
	applicationCategory: 'FinanceApplication',
	operatingSystem: 'Any (web browser)',
	isAccessibleForFree: true,
	offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
});
