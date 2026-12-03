import type { APIRoute, GetStaticPaths } from 'astro';
import { enabledLocales, type Locale } from '../../../i18n/locales';
import { t } from '../../../i18n/ui';
import { toolsFor } from '../../../tools/registry';
import { ogPng } from '../../../lib/og';

export const getStaticPaths: GetStaticPaths = () =>
	enabledLocales().flatMap((lang) => [
		{ params: { lang, id: 'home' } },
		...toolsFor(lang).map((tool) => ({ params: { lang, id: tool.id } })),
	]);

export const GET: APIRoute = async ({ params }) => {
	const lang = params.lang as Locale;
	const ui = t(lang);
	const tool = toolsFor(lang).find((x) => x.id === params.id);
	const png = tool
		? await ogPng({
				kicker: ui.categories[tool.category].name,
				title: tool.locales[lang]!.title,
				description: tool.locales[lang]!.description,
				badge: ui.privacyBadge,
				icon: tool.icon,
				lang,
			})
		: await ogPng({ kicker: '', title: ui.homeTitle, description: ui.homeIntro, badge: ui.privacyBadge, lang });
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
