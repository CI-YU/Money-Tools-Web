/**
 * Break-even analysis.
 *   contribution per unit = price − variable cost
 *   break-even units      = fixed costs ÷ contribution per unit
 *   units for a profit    = (fixed costs + target profit) ÷ contribution per unit
 */

export interface BreakEvenInput {
	fixed: number;
	price: number;
	variable: number;
	targetProfit: number;
}

export interface BreakEvenResult {
	contribution: number;
	/** percent of price */
	contributionMargin: number;
	/** null when price ≤ variable cost */
	units: number | null;
	revenue: number | null;
	unitsForTarget: number | null;
	revenueForTarget: number | null;
}

export function calculate(i: BreakEvenInput): BreakEvenResult {
	const contribution = i.price - i.variable;
	if (contribution <= 0) {
		return { contribution, contributionMargin: i.price > 0 ? (contribution / i.price) * 100 : 0, units: null, revenue: null, unitsForTarget: null, revenueForTarget: null };
	}
	const units = i.fixed / contribution;
	const unitsForTarget = (i.fixed + i.targetProfit) / contribution;
	return {
		contribution,
		contributionMargin: (contribution / i.price) * 100,
		units,
		revenue: units * i.price,
		unitsForTarget,
		revenueForTarget: unitsForTarget * i.price,
	};
}

export const profitAt = (i: BreakEvenInput, units: number) => units * (i.price - i.variable) - i.fixed;
