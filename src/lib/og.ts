/**
 * Social share images (1200×630 PNG) rendered at build time with satori + resvg.
 * One per tool per language, plus one per language for every other page.
 */
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const font = (w: number) => readFileSync(require.resolve(`@fontsource/inter/files/inter-latin-${w}-normal.woff`));
const FONTS = [
	{ name: 'Inter', data: font(400), weight: 400 as const, style: 'normal' as const },
	{ name: 'Inter', data: font(700), weight: 700 as const, style: 'normal' as const },
];

// Traditional Chinese (zh-tw pages): Noto Sans TC ships as ~100 unicode-range subsets per weight.
// Load only the subsets the image's text needs.
const TC_DIR = require.resolve('@fontsource/noto-sans-tc/400.css').replace(/400\.css$/, '');
const tcSubsets = (w: number) =>
	[...readFileSync(`${TC_DIR}${w}.css`, 'utf8').matchAll(/files\/(noto-sans-tc-[\w-]+?\.woff)\) format\('woff'\);\s*unicode-range: ([^;]+);/g)].map(([, file, ranges]) => ({
		file: `${TC_DIR}files/${file}`,
		ranges: ranges!.split(',').map((r) => {
			const [a, b] = r.trim().replace('U+', '').split('-');
			return [parseInt(a!, 16), parseInt(b ?? a!, 16)] as const;
		}),
	}));
const TC = { 400: tcSubsets(400), 700: tcSubsets(700) };
function tcFonts(text: string) {
	const codes = new Set([...text].map((ch) => ch.codePointAt(0)!).filter((c) => c > 0x2000));
	return ([400, 700] as const).flatMap((weight) =>
		TC[weight]
			.filter((s) => [...codes].some((c) => s.ranges.some(([a, b]) => c >= a && c <= b)))
			.map((s) => ({ name: `TC ${s.file.match(/tc-(\d+)-/)![1]}`, data: readFileSync(s.file), weight, style: 'normal' as const })),
	);
}

const C = { bg: '#111614', surface: '#19201d', ink: '#e6ece8', soft: '#a9b5ae', brand: '#4fbf95', brandInk: '#0b1410' };

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({ type, props: { style, children } });

/** Glyphs outside the bundled fonts are swapped for plain ones (CJK is kept for zh-tw). */
let cjk = false;
const clean = (s: string) => s.replace(/↔/g, '/').replace(cjk ? /[^\u0000-ɏ‐-‧€\u3000-\u9fff\uff00-\uffef]/g : /[^\u0000-ɏ‐-‧€]/g, '');

const clip = (s: string, n: number) => {
	if (cjk) n = Math.round(n * 0.45); // full-width characters take about twice the room
	if (s.length <= n) return s;
	const head = s.slice(0, n);
	// Cut at the last word break; Chinese has no spaces, so use its punctuation.
	const at = Math.max(head.lastIndexOf(' '), ...'，、。：；'.split('').map((c) => head.lastIndexOf(c)));
	return `${head.slice(0, at > n / 2 ? at : n).replace(/[,;:–—\-，、：；]\s*$/, '')}…`;
};

export async function ogPng(opts: { kicker: string; title: string; description: string; badge: string; icon?: string; lang?: string }) {
	cjk = opts.lang === 'zh-tw';
	const iconSvg = opts.icon
		? h('img', { width: 72, height: 72 }, undefined)
		: null;
	if (iconSvg) {
		iconSvg.props.src = `data:image/svg+xml;base64,${Buffer.from(
			`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="${C.brand}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${opts.icon}"/></svg>`,
		).toString('base64')}`;
	}
	const tree = h(
		'div',
		{ width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: C.bg, color: C.ink, fontFamily: 'Inter' },
		[
			h('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
				h('div', { width: 52, height: 52, borderRadius: 12, background: C.brand, color: C.brandInk, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 700 }, '$'),
				h('div', { fontSize: 30, fontWeight: 700 }, 'Money Tools'),
				h('div', { fontSize: 26, color: C.soft, marginLeft: 12 }, clean(opts.kicker)),
			]),
			h('div', { display: 'flex', alignItems: 'flex-start', gap: 36 }, [
				...(iconSvg
					? [h('div', { width: 120, height: 120, flexShrink: 0, borderRadius: 28, background: C.surface, display: 'flex', alignItems: 'center', justifyContent: 'center' }, [iconSvg])]
					: []),
				h('div', { display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }, [
					h('div', { fontSize: clean(opts.title).length > 42 ? 58 : 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.02em' }, clean(opts.title)),
					h('div', { fontSize: 28, color: C.soft, lineHeight: 1.4 }, clip(clean(opts.description), 150)),
				]),
			]),
			h('div', { display: 'flex' }, [
				h('div', { display: 'flex', padding: '10px 20px', borderRadius: 999, background: '#1f3a30', color: C.brand, fontSize: 24, fontWeight: 700 }, clean(opts.badge)),
			]),
		],
	);
	const fonts = cjk ? [...FONTS, ...tcFonts(`${opts.kicker}${opts.title}${opts.description}${opts.badge}`)] : FONTS;
	const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
	return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
