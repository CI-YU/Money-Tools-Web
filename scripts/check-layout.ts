/**
 * Layout check on the built site: every page in the sitemap, at phone and tablet widths,
 * with all <details> opened, must not scroll sideways.
 * Usage: bun run build && bun scripts/check-layout.ts
 * Uses the system Google Chrome (preinstalled on GitHub's ubuntu runners), so no browser download.
 */
import { chromium } from 'playwright-core';
import { join } from 'node:path';

const DIST = join(import.meta.dir, '..', 'dist');
const WIDTHS = [320, 375, 414, 768];
const PARALLEL = 4;

const server = Bun.serve({
	port: 0,
	async fetch(req) {
		let path = decodeURIComponent(new URL(req.url).pathname);
		if (path.endsWith('/')) path += 'index.html';
		const file = Bun.file(join(DIST, path));
		return (await file.exists()) ? new Response(file) : new Response('not found', { status: 404 });
	},
});
const origin = `http://127.0.0.1:${server.port}`;

const sitemap = await Bun.file(join(DIST, 'sitemap-0.xml')).text();
const pages = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]!);
if (!pages.length) throw new Error('No pages found in dist/sitemap-0.xml — run the build first.');

const browser = await chromium.launch({ channel: 'chrome' });
const problems: string[] = [];
let next = 0;

async function worker() {
	const ctx = await browser.newContext();
	// Ads and analytics never load from 127.0.0.1 in a check; block anything off-origin.
	await ctx.route(/^(?!http:\/\/127\.0\.0\.1)/, (r) => r.abort());
	const page = await ctx.newPage();
	while (next < pages.length) {
		const path = pages[next++]!;
		for (const width of WIDTHS) {
			await page.setViewportSize({ width, height: 900 });
			await page.goto(origin + path, { waitUntil: 'load' });
			const res = await page.evaluate(() => {
				document.querySelectorAll('details').forEach((d) => (d.open = true));
				const W = document.documentElement.clientWidth;
				const sw = document.documentElement.scrollWidth;
				if (sw <= W + 1) return null;
				const culprits: string[] = [];
				document.querySelectorAll('body *').forEach((el) => {
					if (el.closest('.skip, .sr-only')) return;
					const r = el.getBoundingClientRect();
					if (r.width && r.right > W + 1) {
						let p = el.parentElement;
						while (p && p !== document.body) {
							if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) return;
							p = p.parentElement;
						}
						culprits.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''}`);
					}
				});
				return `${sw}px wide (${[...new Set(culprits)].slice(0, 4).join(', ')})`;
			});
			if (res) problems.push(`${width}px ${path}: ${res}`);
		}
	}
	await ctx.close();
}

await Promise.all(Array.from({ length: PARALLEL }, worker));
await browser.close();
server.stop();

if (problems.length) {
	console.log(problems.map((p) => `✗ ${p}`).join('\n'));
	console.log(`\n${problems.length} layout problem(s) across ${pages.length} pages`);
	process.exit(1);
}
console.log(`✓ ${pages.length} pages × ${WIDTHS.length} widths: no sideways scrolling`);
