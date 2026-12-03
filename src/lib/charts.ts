/** Tiny dependency-free SVG charts for calculators. Colors are CSS vars so dark mode works. */
import { escapeHtml } from './calc-ui';

export interface Series {
	label: string;
	color: string;
	values: number[];
	dashed?: boolean;
}

/**
 * Size the SVG's coordinate system to the element's real width, so 1 unit ≈ 1 CSS px
 * and the 12px axis text stays 12px on a phone instead of being scaled down.
 */
/** Left padding that fits the longest y-axis label (12px text ≈ 7px per character). */
/** Rough label width: capitals ("NT$", "CHF") and CJK characters are wider than digits. */
const textWidth = (l: string) => [...l].reduce((w, ch) => w + (/[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 13 : /[A-Z]/.test(ch) ? 8.8 : 7.2), 0);
function axisPad(labels: string[]) {
	return Math.max(40, Math.ceil(Math.max(...labels.map(textWidth))) + 10);
}

export function chartSize(el: HTMLElement) {
	const W = Math.round(Math.min(Math.max(el.clientWidth || 640, 280), 960));
	const H = W < 520 ? Math.round(Math.max(200, W * 0.66)) : 280;
	return { W, H };
}

function niceCeil(v: number) {
	if (v <= 0) return 1;
	const p = Math.pow(10, Math.floor(Math.log10(v)));
	for (const m of [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
	return 10 * p;
}

/**
 * Multi-line chart. `xs` are the x labels (e.g. years). Tooltips via <title> on hover dots.
 */
export function lineChart(
	el: HTMLElement,
	opts: { xs: number[]; series: Series[]; compact: (n: number) => string; full: (n: number) => string; xName: string },
) {
	const { xs, series } = opts;
	if (!xs.length) {
		el.innerHTML = '';
		return;
	}
	const { W, H } = chartSize(el);
	const all = series.flatMap((s) => s.values).filter(Number.isFinite);
	const rawMax = Math.max(0, ...all);
	const rawMin = Math.min(0, ...all);
	const max = niceCeil(rawMax);
	const min = rawMin < 0 ? -niceCeil(-rawMin) : 0;
	const padL = axisPad([max, min, (max + min) / 2].map(opts.compact)), padR = 12, padT = 10, padB = 26;
	const y = (v: number) => padT + (H - padT - padB) * (1 - (v - min) / (max - min || 1));
	const x = (i: number) => padL + ((W - padL - padR) * i) / Math.max(1, xs.length - 1);

	let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
	const ticks = 4;
	for (let i = 0; i <= ticks; i++) {
		const v = min + ((max - min) / ticks) * i;
		svg += `<line class="grid" x1="${padL}" x2="${W - padR}" y1="${y(v)}" y2="${y(v)}"/>`;
		svg += `<text x="${padL - 6}" y="${y(v) + 4}" text-anchor="end">${escapeHtml(opts.compact(v))}</text>`;
	}
	if (min < 0) svg += `<line class="zero" x1="${padL}" x2="${W - padR}" y1="${y(0)}" y2="${y(0)}"/>`;
	const labelEvery = Math.ceil(xs.length / Math.max(3, Math.floor((W - padL) / 56)));
	xs.forEach((xv, i) => {
		if ((xs.length - 1 - i) % labelEvery === 0) svg += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${xv}</text>`;
	});
	for (const s of series) {
		const pts = s.values.map((v, i) => (Number.isFinite(v) ? `${x(i).toFixed(1)},${y(v).toFixed(1)}` : null)).filter(Boolean);
		svg += `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"${s.dashed ? ' stroke-dasharray="6 5"' : ''} points="${pts.join(' ')}"/>`;
	}
	// Tap/hover targets: one full-height column per x, listing every series value.
	const col = (W - padL - padR) / Math.max(1, xs.length - 1);
	xs.forEach((xv, i) => {
		const tip = `${opts.xName} ${xv}${colon()} ` + series.map((s) => `${s.label} ${Number.isFinite(s.values[i]!) ? opts.full(s.values[i]!) : '–'}`).join(' · ');
		const left = Math.max(padL, x(i) - col / 2);
		const right = Math.min(W - padR, x(i) + col / 2);
		svg += `<rect class="hit" x="${left}" y="${padT}" width="${Math.max(1, right - left)}" height="${H - padT - padB}" fill="transparent" data-tip="${escapeHtml(tip)}"/>`;
	});
	svg += `</svg>`;
	el.innerHTML = svg;
	bindTips();
}

/**
 * Stacked bars (bottom part + top part) per x, e.g. contributions + interest by year.
 * Shows at most ~one bar per 14px so it stays readable on phones.
 */
export function stackedBars(
	el: HTMLElement,
	opts: {
		xs: number[];
		bottom: { label: string; color: string; values: number[] };
		top: { label: string; color: string; values: number[] };
		compact: (n: number) => string;
		full: (n: number) => string;
		xName: string;
	},
) {
	const n = opts.xs.length;
	if (!n) {
		el.innerHTML = '';
		return;
	}
	const { W, H } = chartSize(el);
	const peak = niceCeil(Math.max(1, ...opts.bottom.values.map((b, i) => b + (opts.top.values[i] ?? 0))));
	const padL = axisPad([peak, peak * 0.75].map(opts.compact)), padR = 8, padT = 10, padB = 26;
	const step = Math.ceil(n / Math.max(8, Math.floor((W - padL) / 14)));
	const idx = Array.from({ length: n }, (_, i) => i).filter((i) => (n - 1 - i) % step === 0);
	const totals = idx.map((i) => opts.bottom.values[i]! + opts.top.values[i]!);
	const max = niceCeil(Math.max(1, ...totals));
	const y = (v: number) => padT + (H - padT - padB) * (1 - v / max);
	const slot = (W - padL - padR) / idx.length;
	const bw = Math.max(2, slot * 0.7);
	let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
	for (let t = 0; t <= 4; t++) {
		const v = (max / 4) * t;
		svg += `<line class="grid" x1="${padL}" x2="${W - padR}" y1="${y(v)}" y2="${y(v)}"/>`;
		svg += `<text x="${padL - 6}" y="${y(v) + 4}" text-anchor="end">${escapeHtml(opts.compact(v))}</text>`;
	}
	const labelEvery = Math.ceil(idx.length / Math.max(3, Math.floor((W - padL) / 56)));
	idx.forEach((i, k) => {
		const x = padL + k * slot + (slot - bw) / 2;
		const b = opts.bottom.values[i]!;
		const t = opts.top.values[i]!;
		const title = `${opts.xName} ${opts.xs[i]}${colon()} ${opts.full(b + t)} (${opts.bottom.label} ${opts.full(b)}, ${opts.top.label} ${opts.full(t)})`;
		svg += `<g class="hit-bar" data-tip="${escapeHtml(title)}"><rect x="${padL + k * slot}" y="${padT}" width="${slot}" height="${H - padT - padB}" fill="transparent"/>`;
		svg += `<rect x="${x}" y="${y(b)}" width="${bw}" height="${Math.max(0, y(0) - y(b))}" fill="${opts.bottom.color}" rx="1"/>`;
		svg += `<rect x="${x}" y="${y(b + t)}" width="${bw}" height="${Math.max(0, y(b) - y(b + t))}" fill="${opts.top.color}" rx="1"/>`;
		svg += `</g>`;
		if ((idx.length - 1 - k) % labelEvery === 0) svg += `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${opts.xs[i]}</text>`;
	});
	el.innerHTML = svg + `</svg>`;
	bindTips();
}

/**
 * Chart values on tap (phones) and hover (mouse): a small label inside the chart,
 * driven by the data-tip of the column under the pointer. Bound once per page.
 */
const colon = () => (document.documentElement.lang === 'fr' ? '\u00a0:' : document.documentElement.lang === 'zh-TW' ? '：' : ':');
let tipsBound = false;
function bindTips() {
	if (tipsBound) return;
	tipsBound = true;
	const clear = () => {
		document.querySelectorAll('.chart .is-active').forEach((n) => n.classList.remove('is-active'));
		document.querySelectorAll('.chart-tip').forEach((n) => n.remove());
	};
	const show = (e: PointerEvent) => {
		const target = e.target instanceof Element ? e.target : null;
		const hit = target?.closest<SVGElement>('[data-tip]');
		const chart = target?.closest<HTMLElement>('.chart');
		if (!hit || !chart) {
			if (e.type === 'pointerdown' || e.pointerType === 'mouse') clear();
			return;
		}
		chart.querySelectorAll('.is-active').forEach((n) => n.classList.remove('is-active'));
		hit.classList.add('is-active');
		let tip = chart.querySelector<HTMLElement>('.chart-tip');
		if (!tip) {
			tip = document.createElement('div');
			tip.className = 'chart-tip';
			tip.setAttribute('aria-hidden', 'true');
			chart.append(tip);
		}
		tip.textContent = hit.getAttribute('data-tip');
		const box = chart.getBoundingClientRect();
		const x = e.clientX - box.left;
		tip.style.left = `${Math.min(Math.max(x - tip.offsetWidth / 2, 0), Math.max(0, box.width - tip.offsetWidth))}px`;
	};
	document.addEventListener('pointerdown', show);
	document.addEventListener('pointermove', (e) => {
		if (e.pointerType === 'mouse') show(e);
	});
}

/** One horizontal 100% stacked bar, e.g. where an hourly rate goes. */
export function splitBar(el: HTMLElement, parts: { label: string; value: number; color: string }[], full: (n: number) => string) {
	const total = parts.reduce((a, p) => a + Math.max(0, p.value), 0) || 1;
	el.innerHTML =
		`<div class="split-bar">` +
		parts
			.filter((p) => p.value > 0)
			.map(
				(p) =>
					`<span style="width:${((p.value / total) * 100).toFixed(2)}%;background:${p.color}" title="${escapeHtml(`${p.label}: ${full(p.value)}`)}"></span>`,
			)
			.join('') +
		`</div><ul class="legend split-legend">` +
		parts
			.map((p) => `<li><i style="background:${p.color}"></i>${escapeHtml(p.label)} <strong>${escapeHtml(full(p.value))}</strong> <span class="muted">(${Math.round((Math.max(0, p.value) / total) * 100)}%)</span></li>`)
			.join('') +
		`</ul>`;
}
