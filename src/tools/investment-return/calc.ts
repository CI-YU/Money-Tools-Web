/** Return on investment and compound annual growth rate (CAGR). */
export interface ReturnInput {
	start: number;
	end: number;
	years: number;
}

export interface ReturnResult {
	gain: number;
	/** total return, percent */
	roi: number;
	/** compound annual growth rate, percent (NaN when it can't be computed) */
	cagr: number;
	/** value at the end of each year if it had grown at exactly the CAGR */
	path: number[];
	/** years to double at this CAGR (Infinity if not growing) */
	doubling: number;
}

export function investmentReturn(i: ReturnInput): ReturnResult {
	const gain = i.end - i.start;
	const roi = i.start > 0 ? (gain / i.start) * 100 : NaN;
	const cagr = i.start > 0 && i.end >= 0 && i.years > 0 ? (Math.pow(i.end / i.start, 1 / i.years) - 1) * 100 : NaN;
	const g = cagr / 100;
	const n = Math.max(1, Math.ceil(i.years));
	const path = Number.isFinite(g) ? Array.from({ length: n + 1 }, (_, y) => i.start * Math.pow(1 + g, Math.min(y, i.years))) : [];
	const doubling = g > 0 ? Math.log(2) / Math.log(1 + g) : Infinity;
	return { gain, roi, cagr, path, doubling };
}
