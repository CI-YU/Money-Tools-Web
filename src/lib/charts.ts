/** Tiny dependency-free SVG charts for calculators. Colors are CSS vars so dark mode works. */
import { escapeHtml } from './calc-ui';

export interface Series {
	label: string;
	color: string;
	values: number[];
	dashed?: boolean;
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
	const W = 640, H = 260, padL = 60, padR = 12, padT = 10, padB = 26;
	const all = series.flatMap((s) => s.values).filter(Number.isFinite);
	const rawMax = Math.max(0, ...all);
	const rawMin = Math.min(0, ...all);
	const max = niceCeil(rawMax);
	const min = rawMin < 0 ? -niceCeil(-rawMin) : 0;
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
	const labelEvery = Math.ceil(xs.length / 10);
	xs.forEach((xv, i) => {
		if ((xs.length - 1 - i) % labelEvery === 0) svg += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${xv}</text>`;
	});
	for (const s of series) {
		const pts = s.values.map((v, i) => (Number.isFinite(v) ? `${x(i).toFixed(1)},${y(v).toFixed(1)}` : null)).filter(Boolean);
		svg += `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"${s.dashed ? ' stroke-dasharray="6 5"' : ''} points="${pts.join(' ')}"/>`;
	}
	// Hover targets (one per x) listing every series value.
	const step = Math.ceil(xs.length / 60);
	xs.forEach((xv, i) => {
		if (i % step !== 0 && i !== xs.length - 1) return;
		const title = `${opts.xName} ${xv}: ` + series.map((s) => `${s.label} ${Number.isFinite(s.values[i]!) ? opts.full(s.values[i]!) : '–'}`).join(' · ');
		svg += `<rect class="hit" x="${x(i) - 6}" y="${padT}" width="12" height="${H - padT - padB}" fill="transparent"><title>${escapeHtml(title)}</title></rect>`;
	});
	svg += `</svg>`;
	el.innerHTML = svg;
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
