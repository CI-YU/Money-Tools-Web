/** Net worth = everything you own − everything you owe. */
export interface NetWorthInput {
	assets: number[];
	debts: number[];
}

export interface NetWorthResult {
	assets: number;
	debts: number;
	netWorth: number;
	/** debts as a percent of assets (NaN with no assets) */
	debtRatio: number;
}

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export function netWorth(i: NetWorthInput): NetWorthResult {
	const assets = sum(i.assets);
	const debts = sum(i.debts);
	return { assets, debts, netWorth: assets - debts, debtRatio: assets > 0 ? (debts / assets) * 100 : NaN };
}
