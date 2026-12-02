/**
 * Locales. Add a locale here (enabled: true) plus its strings in ui.ts,
 * its tool slugs/content, and its legal pages to publish it.
 */
export const LOCALES = {
	en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US', enabled: true },
	de: { label: 'Deutsch', htmlLang: 'de', ogLocale: 'de_DE', enabled: false },
	es: { label: 'Español', htmlLang: 'es', ogLocale: 'es_ES', enabled: false },
	fr: { label: 'Français', htmlLang: 'fr', ogLocale: 'fr_FR', enabled: false },
	pt: { label: 'Português', htmlLang: 'pt', ogLocale: 'pt_BR', enabled: false },
} as const;

export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = 'en';

export const enabledLocales = (): Locale[] =>
	(Object.keys(LOCALES) as Locale[]).filter((l) => LOCALES[l].enabled);

export const localeStaticPaths = () => enabledLocales().map((lang) => ({ params: { lang } }));
