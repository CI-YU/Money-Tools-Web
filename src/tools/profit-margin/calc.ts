/**
 * Margin vs markup.
 *   profit = price − cost
 *   margin = profit / price   (share of the selling price that is profit)
 *   markup = profit / cost    (how much you add on top of cost)
 */

export type Mode = 'price' | 'margin' | 'markup';

export interface MarginResult {
	cost: number;
	price: number;
	profit: number;
	/** percent, null if price is 0 */
	margin: number | null;
	/** percent, null if cost is 0 */
	markup: number | null;
}

export function fromPrice(cost: number, price: number): MarginResult {
	const profit = price - cost;
	return { cost, price, profit, margin: price !== 0 ? (profit / price) * 100 : null, markup: cost !== 0 ? (profit / cost) * 100 : null };
}

/** Price needed for a target margin (margin must be < 100%). */
export function fromMargin(cost: number, marginPct: number): MarginResult | null {
	if (marginPct >= 100) return null;
	return fromPrice(cost, cost / (1 - marginPct / 100));
}

export function fromMarkup(cost: number, markupPct: number): MarginResult {
	return fromPrice(cost, cost * (1 + markupPct / 100));
}

export const marginToMarkup = (m: number) => (m >= 100 ? Infinity : (m / (100 - m)) * 100);
export const markupToMargin = (k: number) => (k / (100 + k)) * 100;
