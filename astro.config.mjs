// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), 'PUBLIC_');
const site = (env.PUBLIC_SITE_URL || 'https://money.ci-yu.top').replace(/\/$/, '');

export default defineConfig({
	output: 'static',
	site,
	trailingSlash: 'always',
	build: { inlineStylesheets: 'always' },
	integrations: [
		sitemap({
			// Only real content pages; skip the root redirect and 404.
			filter: (url) => {
				const path = new URL(url).pathname;
				return path !== '/' && !path.startsWith('/404');
			},
			// Copy what each built page already declares: its language versions (hreflang) and the
			// date it was last updated, so Google knows the translations and what to recrawl first.
			serialize(item) {
				let html = '';
				try {
					html = readFileSync(fileURLToPath(new URL(`./dist${new URL(item.url).pathname}index.html`, import.meta.url)), 'utf8');
				} catch {
					return item;
				}
				const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(([, lang, url]) => ({ lang, url }));
				if (links.length) item.links = links;
				const updated = html.match(/<time datetime="(\d{4}-\d{2}-\d{2})"/)?.[1];
				if (updated) item.lastmod = updated;
				return item;
			},
		}),
	],
});
