// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sitemap from '@astrojs/sitemap';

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
		}),
	],
});
