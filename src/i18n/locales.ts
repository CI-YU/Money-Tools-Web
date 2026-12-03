/**
 * Locales. Add a locale here (enabled: true) plus its strings in ui.ts,
 * its tool slugs/content, and its legal pages to publish it.
 */
export const LOCALES = {
	en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US', enabled: true },
	de: { label: 'Deutsch', htmlLang: 'de', ogLocale: 'de_DE', enabled: true },
	es: { label: 'Español', htmlLang: 'es', ogLocale: 'es_ES', enabled: true },
	fr: { label: 'Français', htmlLang: 'fr', ogLocale: 'fr_FR', enabled: true },
	pt: { label: 'Português', htmlLang: 'pt', ogLocale: 'pt_BR', enabled: true },
	'zh-tw': { label: '繁體中文', htmlLang: 'zh-TW', ogLocale: 'zh_TW', enabled: true },
} as const;

export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = 'en';

export const enabledLocales = (): Locale[] =>
	(Object.keys(LOCALES) as Locale[]).filter((l) => LOCALES[l].enabled);

export const localeStaticPaths = () => enabledLocales().map((lang) => ({ params: { lang } }));
