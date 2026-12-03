/**
 * How long will my savings last? Monthly withdrawals that rise with inflation each year,
 * the balance earning a fixed return (monthly compounding).
 */
export interface DrawInput {
	savings: number;
	/** first year's monthly withdrawal */
	monthly: number;
	/** annual return, percent */
	ret: number;
	/** annual inflation, percent (raises the withdrawal once a year) */
	inflation: number;
}

export interface DrawResult {
	/** months the money lasts (Infinity if it never runs out within 100 years) */
	months: number;
	/** balance at the end of each year (stops when it hits zero) */
	balances: number[];
	/** total withdrawn until it ran out (or over 100 years) */
	withdrawn: number;
}

const MAX_MONTHS = 100 * 12;

export function drawdown(i: DrawInput): DrawResult {
	const r = Math.pow(1 + i.ret / 100, 1 / 12) - 1;
	let bal = i.savings;
	let w = i.monthly;
	let withdrawn = 0;
	const balances = [bal];
	for (let m = 1; m <= MAX_MONTHS; m++) {
		bal *= 1 + r;
		if (bal <= w) {
			withdrawn += Math.max(0, bal);
			balances.push(0);
			return { months: m - 1 + Math.max(0, bal) / w, balances, withdrawn };
		}
		bal -= w;
		withdrawn += w;
		if (m % 12 === 0) {
			balances.push(bal);
			w *= 1 + i.inflation / 100;
		}
	}
	return { months: Infinity, balances, withdrawn };
}

/** Largest first-year monthly withdrawal that lasts at least `years` (binary search). */
export function sustainable(i: Omit<DrawInput, 'monthly'>, years: number): number {
	let lo = 0;
	let hi = i.savings; // withdrawing everything in month one is the upper bound
	for (let k = 0; k < 60; k++) {
		const mid = (lo + hi) / 2;
		if (drawdown({ ...i, monthly: mid }).months >= years * 12) lo = mid;
		else hi = mid;
	}
	return lo;
}
