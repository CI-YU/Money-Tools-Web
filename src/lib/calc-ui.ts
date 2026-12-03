/**
 * Client-side plumbing shared by every calculator:
 * validation, currency formatting, URL state (?field=value for non-defaults),
 * copy-link / reset buttons and GA4 events.
 */
import { makeFormatter, type Fmt } from './currency';
import { pageAmountScale, regionalCurrency, scaleAmount } from './region';
import { AMOUNT_SCALE } from './currency';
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

	// Start in the visitor's own currency (en-GB → GBP, es-MX → MXN). Done before the defaults
	// are captured, so it counts as the default: not written to links, restored by Reset.
	const currencySelect = form.elements.namedItem('currency');
	// How much the page's dollar-sized example amounts were multiplied by (NT$ pages ×30, a ¥
	// visitor ×150), for calculators that build their own example lists (salary tables).
	const pageScale = AMOUNT_SCALE[(document.documentElement.lang || 'en').toLowerCase()] ?? 1;
	form.dataset.amountScale = String(pageScale);
	if (currencySelect instanceof HTMLSelectElement) {
		const local = regionalCurrency(document.documentElement.lang || 'en');
		if (local && [...currencySelect.options].some((o) => o.value === local)) {
			// Example amounts are written for the page's own currency; rescale them so a NT$ or ¥
			// visitor sees believable numbers. (Scenario presets are percentages, so they stay.)
			const k = pageAmountScale(currencySelect.value, local, pageScale);
			currencySelect.value = local;
			form.dataset.amountScale = String(pageScale * k);
			if (k !== 1) {
				const money = (el: Element | null) => !!el?.closest('.field')?.querySelector('[data-num-echo]');
				form.querySelectorAll<HTMLInputElement>('input[type="number"]').forEach((el) => {
					if (!money(el) || el.closest('[data-dynamic]')) return;
					if (el.max) el.max = String(Number(el.max) * Math.max(1, k));
					if (el.value !== '') el.value = String(scaleAmount(Number(el.value), k));
				});
			}
		}
	}

	// Defaults = initial values of every named control (dynamic rows use `extra`).
	const DEFAULTS: Record<string, string> = {};
	for (const el of Array.from(form.elements) as HTMLInputElement[]) {
		if (el.name && !el.closest('[data-dynamic]')) DEFAULTS[el.name] = el.value;
	}

	const nf = new Intl.NumberFormat(document.documentElement.lang || 'en', { maximumFractionDigits: 2 });

	function readNumber(name: string): number | null {
		const el = field(name) as HTMLInputElement;
		const v = el.value.trim() === '' ? NaN : Number(el.value);
		const min = Number(el.min);
		const max = Number(el.max);
		const ok = Number.isFinite(v) && v >= min && v <= max;
		el.setAttribute('aria-invalid', ok ? 'false' : 'true');
		const wrap = el.closest('.field') ?? el.parentElement!;
		const errId = `${el.id || name}-error`;
		let msg = wrap.querySelector<HTMLElement>(':scope > .field-error');
		const hintId = wrap.querySelector<HTMLElement>(':scope > .hint')?.id;
		if (!ok) {
			if (!msg) {
				msg = document.createElement('p');
				msg.className = 'field-error';
				msg.id = errId;
				wrap.append(msg);
			}
			msg.textContent = cfg.common.invalid.replace('{min}', nf.format(min)).replace('{max}', nf.format(max));
			el.setAttribute('aria-describedby', [errId, hintId].filter(Boolean).join(' '));
		} else {
			msg?.remove();
			if (hintId) el.setAttribute('aria-describedby', hintId);
			else el.removeAttribute('aria-describedby');
		}
		return ok ? v : null;
	}

	function ctx(): Ctx<S> {
		return { form, fmt: makeFormatter(select('currency') || 'USD', document.documentElement.lang), strings: cfg.strings, common: cfg.common, out, field, select };
	}

	const results = form.querySelector<HTMLElement>('.results');
	const staleNote = form.querySelector<HTMLElement>('[data-stale-note]');
	const announcer = form.querySelector<HTMLElement>('[data-announce]');
	let valid = true;

	function setStale(stale: boolean) {
		results?.classList.toggle('is-stale', stale);
		results?.setAttribute('aria-busy', stale ? 'true' : 'false');
		if (staleNote) staleNote.hidden = !stale;
		mobile.refresh();
	}

	/** The one number that matters on this tool: an explicit summary, else the primary stat, else the first stat. */
	function headline(): { label: string; value: string } | null {
		const explicit = form.querySelector<HTMLElement>('[data-mobile-summary]');
		if (explicit && explicit.textContent?.trim()) return { label: '', value: explicit.textContent.trim() };
		const stat = form.querySelector<HTMLElement>('.stat.primary') ?? form.querySelector<HTMLElement>('.stat');
		if (!stat) return null;
		return {
			label: stat.querySelector('.label')?.textContent?.trim() ?? '',
			value: stat.querySelector('.value')?.textContent?.trim() ?? '',
		};
	}

	let announceTimer: number | undefined;
	function announce() {
		if (!announcer) return;
		clearTimeout(announceTimer);
		announceTimer = window.setTimeout(() => {
			const h = headline();
			announcer.textContent = valid ? (h ? `${h.label}${h.label ? ': ' : ''}${h.value}` : '') : cfg.common.staleNote;
		}, 700);
	}

	// "More options · 2 changed": show how many hidden assumptions differ from the defaults.
	const advanced = Array.from(form.querySelectorAll<HTMLDetailsElement>('details.calc-advanced')).map((d) => {
		const badge = document.createElement('span');
		badge.className = 'changed-count';
		d.querySelector('summary')?.append(badge);
		return { d, badge };
	});
	function refreshChanged() {
		for (const { d, badge } of advanced) {
			let n = 0;
			d.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input[name], select[name]').forEach((el) => {
				if (el.name in DEFAULTS && el.value !== DEFAULTS[el.name]) n++;
			});
			badge.textContent = n ? cfg.common.changedCount.replace('{n}', String(n)) : '';
		}
	}

	// Scenario buttons set one field; the matching one shows as pressed.
	const presets = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-preset-field]'));
	for (const b of presets) {
		b.addEventListener('click', () => {
			const el = field(b.dataset.presetField!);
			el.value = b.dataset.presetValue!;
			el.dispatchEvent(new Event('input', { bubbles: true }));
		});
	}
	function refreshPresets() {
		for (const b of presets) {
			const on = Number(field(b.dataset.presetField!).value) === Number(b.dataset.presetValue);
			b.setAttribute('aria-pressed', on ? 'true' : 'false');
		}
	}

	// Every results table can be downloaded as CSV (Excel-friendly: ; outside English, with BOM).
	const lang = document.documentElement.lang || 'en';
	form.querySelectorAll<HTMLTableElement>('.results table.data').forEach((table, i) => {
		const btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'btn btn-small csv-btn';
		btn.textContent = cfg.common.downloadCsv;
		(table.closest('.table-scroll') ?? table).after(btn);
		btn.addEventListener('click', () => {
			const sep = lang === 'en' ? ',' : ';';
			const cell = (t: string) => `"${t.replace(/\s+/g, ' ').replace(' ←', '').trim().replace(/"/g, '""')}"`;
			const rows = Array.from(table.querySelectorAll('tr')).map((tr) =>
				Array.from(tr.querySelectorAll('th, td')).map((c) => cell(c.textContent ?? '')).join(sep),
			);
			const blob = new Blob(['\ufeff' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
			const a = document.createElement('a');
			a.href = URL.createObjectURL(blob);
			a.download = `${toolId}${i ? `-${i + 1}` : ''}.csv`;
			a.click();
			setTimeout(() => URL.revokeObjectURL(a.href), 1000);
			track('tool_download', { tool_name: toolId, tool_category: category });
		});
	});

	function update() {
		refreshChanged();
		refreshPresets();
		const c = ctx();
		form.querySelectorAll('[data-currency-symbol]').forEach((n) => (n.textContent = c.fmt.symbol));
		// Big amounts are hard to read in a bare number input: echo them with separators.
		form.querySelectorAll<HTMLElement>('[data-num-echo]').forEach((n) => {
			const input = n.closest('.field')?.querySelector('input');
			const v = input && input.value.trim() !== '' ? Number(input.value) : NaN;
			n.textContent = Number.isFinite(v) && Math.abs(v) >= 1000 ? c.fmt.money(v) : '';
		});
		const values = {} as Record<K, number>;
		let ok = true;
		for (const n of opts.numeric) {
			const v = readNumber(n);
			if (v === null) ok = false;
			else values[n] = v;
		}
		if (opts.extra?.valid && !opts.extra.valid()) ok = false;
		valid = ok;
		if (ok) opts.update(values, c);
		setStale(!ok);
		announce();
	}

	// Phones: pin the headline result to the bottom while the inputs are on screen
	// and the results are not, so every change shows its effect without scrolling.
	const mobile = (() => {
		const bar = form.querySelector<HTMLButtonElement>('[data-mobile-result]');
		const label = form.querySelector<HTMLElement>('[data-mobile-label]');
		const value = form.querySelector<HTMLElement>('[data-mobile-value]');
		let resultsVisible = true;
		let formVisible = false;
		const small = window.matchMedia('(max-width: 640px)');
		function refresh() {
			if (!bar || !label || !value) return;
			const h = headline();
			label.textContent = valid ? (h?.label ?? '') : cfg.common.staleLabel;
			value.textContent = h?.value ?? '';
			bar.classList.toggle('is-stale', !valid);
			bar.hidden = !(small.matches && formVisible && !resultsVisible && h);
		}
		if (bar && results && 'IntersectionObserver' in window) {
			const target = form.querySelector<HTMLElement>('[data-mobile-summary]') ?? form.querySelector<HTMLElement>('.stat.primary') ?? form.querySelector<HTMLElement>('.stat') ?? results;
			new IntersectionObserver(([e]) => {
				resultsVisible = !!e?.isIntersecting;
				refresh();
			}).observe(target);
			new IntersectionObserver(([e]) => {
				formVisible = !!e?.isIntersecting;
				refresh();
			}).observe(form);
			small.addEventListener('change', refresh);
			bar.addEventListener('click', () => {
				target.scrollIntoView({ behavior: 'smooth', block: 'center' });
			});
		}
		return { refresh };
	})();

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

	// Remember the last inputs in this browser so returning visitors don't retype them.
	// A shared link (?…) always wins over what was saved.
	const STORE_KEY = `money-tools:calc:${document.documentElement.lang || 'en'}:${toolId}`;
	const MAX_AGE = 90 * 24 * 60 * 60 * 1000;
	function storeRead(): string | null {
		try {
			const raw = localStorage.getItem(STORE_KEY);
			if (!raw) return null;
			const { q, t } = JSON.parse(raw) as { q?: unknown; t?: unknown };
			if (typeof q !== 'string' || typeof t !== 'number' || Date.now() - t > MAX_AGE) {
				localStorage.removeItem(STORE_KEY);
				return null;
			}
			return q;
		} catch {
			return null;
		}
	}
	function storeWrite(query: string) {
		try {
			if (query) localStorage.setItem(STORE_KEY, JSON.stringify({ q: query, t: Date.now() }));
			else localStorage.removeItem(STORE_KEY);
		} catch {
			/* storage blocked: nothing to remember */
		}
	}
	const restoreNote = form.querySelector<HTMLElement>('[data-restore-note]');

	function applyParams(search: string) {
		const params = new URLSearchParams(search);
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
		urlTimer = window.setTimeout(() => {
			if (!valid) return;
			const url = urlWithState();
			history.replaceState(null, '', url);
			storeWrite(url.split('?')[1] ?? '');
		}, 400);
	};
	form.addEventListener('input', onChange);
	form.addEventListener('submit', (e) => e.preventDefault());

	form.querySelector('[data-action="copy"]')?.addEventListener('click', async (e) => {
		const btn = e.currentTarget as HTMLButtonElement;
		if (!valid) {
			form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
			return;
		}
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
	function resetAll() {
		for (const [k, def] of Object.entries(DEFAULTS)) field(k).value = def;
		opts.extra?.reset();
		history.replaceState(null, '', location.pathname);
		storeWrite('');
		if (restoreNote) restoreNote.hidden = true;
		update();
	}
	form.querySelector('[data-action="reset"]')?.addEventListener('click', resetAll);
	form.querySelector('[data-action="start-over"]')?.addEventListener('click', () => {
		resetAll();
		form.querySelector<HTMLElement>('input, select')?.focus();
	});

	let lastWidth = form.clientWidth;
	let resizeTimer: number | undefined;
	window.addEventListener('resize', () => {
		clearTimeout(resizeTimer);
		resizeTimer = window.setTimeout(() => {
			if (form.clientWidth !== lastWidth) {
				lastWidth = form.clientWidth;
				update();
			}
		}, 150);
	});

	if (location.search) {
		applyParams(location.search);
	} else {
		const saved = storeRead();
		if (saved) {
			applyParams(saved);
			history.replaceState(null, '', `${location.pathname}?${saved}`);
			if (restoreNote) restoreNote.hidden = false;
		}
	}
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
