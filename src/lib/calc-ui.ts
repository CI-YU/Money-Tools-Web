/**
 * Client-side plumbing shared by every calculator:
 * validation, currency formatting, URL state (?field=value for non-defaults),
 * copy-link / reset buttons and GA4 events.
 */
import { makeFormatter, type Fmt } from './currency';
import { track, trackFirstUse } from './analytics';
import type { CalcStrings } from '../i18n/calc';

export interface ExtraState {
	/** query-string key */
	key: string;
	/** serialised value, or '' when it equals the default */
	get(): string;
	set(value: string): void;
	reset(): void;
	/** false while extra inputs are invalid */
	valid?(): boolean;
}

interface Options<K extends string, S> {
	formId: string;
	numeric: readonly K[];
	update: (values: Record<K, number>, ctx: Ctx<S>) => void;
	extra?: ExtraState;
}

export interface Ctx<S> {
	form: HTMLFormElement;
	fmt: Fmt;
	strings: S;
	common: CalcStrings;
	out: (name: string) => HTMLElement;
	field: (name: string) => HTMLInputElement | HTMLSelectElement;
	select: (name: string) => string;
}

export function initCalculator<K extends string, S = Record<string, string>>(opts: Options<K, S>) {
	const form = document.getElementById(opts.formId) as HTMLFormElement;
	const cfg = JSON.parse(form.querySelector('[data-calc-config]')!.textContent!) as {
		common: CalcStrings;
		strings: S;
	};
	const root = form.closest<HTMLElement>('[data-tool-id]');
	const toolId = root?.dataset.toolId ?? opts.formId;
	const category = root?.dataset.toolCategory ?? '';
	const markUsed = trackFirstUse(toolId, category);

	const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;
	const out = (name: string) => form.querySelector<HTMLElement>(`[data-out="${name}"]`)!;
	const select = (name: string) => field(name).value;

	// Defaults = initial values of every named control (dynamic rows use `extra`).
	const DEFAULTS: Record<string, string> = {};
	for (const el of Array.from(form.elements) as HTMLInputElement[]) {
		if (el.name && !el.closest('[data-dynamic]')) DEFAULTS[el.name] = el.value;
	}

	function readNumber(name: string): number | null {
		const el = field(name) as HTMLInputElement;
		const v = el.value.trim() === '' ? NaN : Number(el.value);
		const min = Number(el.min);
		const max = Number(el.max);
		const ok = Number.isFinite(v) && v >= min && v <= max;
		el.setAttribute('aria-invalid', ok ? 'false' : 'true');
		const wrap = el.closest('.field') ?? el.parentElement!;
		let msg = wrap.querySelector(':scope > .field-error');
		if (!ok) {
			if (!msg) {
				msg = document.createElement('p');
				msg.className = 'field-error';
				wrap.append(msg);
			}
			msg.textContent = cfg.common.invalid.replace('{min}', String(min)).replace('{max}', String(max));
		} else msg?.remove();
		return ok ? v : null;
	}

	function ctx(): Ctx<S> {
		return { form, fmt: makeFormatter(select('currency') || 'USD'), strings: cfg.strings, common: cfg.common, out, field, select };
	}

	function update() {
		const c = ctx();
		form.querySelectorAll('[data-currency-symbol]').forEach((n) => (n.textContent = c.fmt.symbol));
		const values = {} as Record<K, number>;
		let ok = true;
		for (const n of opts.numeric) {
			const v = readNumber(n);
			if (v === null) ok = false;
			else values[n] = v;
		}
		if (opts.extra?.valid && !opts.extra.valid()) ok = false;
		if (ok) opts.update(values, c);
	}

	function urlWithState() {
		const params = new URLSearchParams();
		for (const [k, def] of Object.entries(DEFAULTS)) {
			const val = field(k).value;
			if (val !== def) params.set(k, val);
		}
		if (opts.extra) {
			const v = opts.extra.get();
			if (v) params.set(opts.extra.key, v);
		}
		const qs = params.toString();
		return `${location.pathname}${qs ? `?${qs}` : ''}`;
	}

	function loadFromUrl() {
		const params = new URLSearchParams(location.search);
		for (const [k, val] of params) {
			if (opts.extra && k === opts.extra.key) {
				opts.extra.set(val);
				continue;
			}
			if (!(k in DEFAULTS)) continue;
			const el = field(k);
			if (el instanceof HTMLSelectElement && ![...el.options].some((o) => o.value === val)) continue;
			el.value = val;
			// Reveal the "more options" panel if a value inside it was set.
			el.closest('details')?.setAttribute('open', '');
		}
	}

	let urlTimer: number | undefined;
	const onChange = () => {
		markUsed();
		update();
		clearTimeout(urlTimer);
		urlTimer = window.setTimeout(() => history.replaceState(null, '', urlWithState()), 400);
	};
	form.addEventListener('input', onChange);
	form.addEventListener('submit', (e) => e.preventDefault());

	form.querySelector('[data-action="copy"]')?.addEventListener('click', async (e) => {
		const btn = e.currentTarget as HTMLButtonElement;
		const url = `${location.origin}${urlWithState()}`;
		try {
			await navigator.clipboard.writeText(url);
		} catch {
			window.prompt(cfg.common.copyLink, url);
		}
		const label = btn.querySelector('span')!;
		label.textContent = cfg.common.copied;
		setTimeout(() => (label.textContent = cfg.common.copyLink), 1800);
		track('tool_share', { tool_name: toolId, tool_category: category });
	});
	form.querySelector('[data-action="reset"]')?.addEventListener('click', () => {
		for (const [k, def] of Object.entries(DEFAULTS)) field(k).value = def;
		opts.extra?.reset();
		history.replaceState(null, '', location.pathname);
		update();
	});

	loadFromUrl();
	update();

	return { update: onChange, refresh: update };
}

/** Render rows into a <tbody>. Cells are already-formatted strings (escaped). */
export function renderRows(tbody: HTMLElement, rows: (string | number)[][]) {
	tbody.innerHTML = rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(String(c))}</td>`).join('')}</tr>`).join('');
}

export function escapeHtml(s: string) {
	return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);
}
