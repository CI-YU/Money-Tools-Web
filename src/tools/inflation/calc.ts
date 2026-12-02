/** Inflation: future cost of today's prices, and the future purchasing power of today's money. */

export interface InflationRow {
	year: number;
	/** What something costing `amount` today will cost */
	futureCost: number;
	/** What `amount` of cash will buy, in today's money */
	purchasingPower: number;
}

export function project(amount: number, rate: number, years: number): InflationRow[] {
	const rows: InflationRow[] = [];
	for (let y = 0; y <= Math.round(years); y++) {
		const f = Math.pow(1 + rate / 100, y);
		rows.push({ year: y, futureCost: amount * f, purchasingPower: amount / f });
	}
	return rows;
}

/** Years for prices to double (exact; the rule of 70/72 approximates this). */
export function doublingYears(rate: number): number | null {
	return rate > 0 ? Math.log(2) / Math.log(1 + rate / 100) : null;
}

/** Return needed just to keep pace, given a nominal return: real ≈ (1+n)/(1+i) − 1 */
export function realReturn(nominal: number, inflation: number): number {
	return ((1 + nominal / 100) / (1 + inflation / 100) - 1) * 100;
}
