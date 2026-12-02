/** Emergency fund: target = monthly essentials × months of cover; time to fill the gap. */

export interface FundInput {
	essentials: number[];
	months: number;
	current: number;
	monthlySaving: number;
	/** Interest on the fund, percent per year */
	rate: number;
}

export interface FundResult {
	monthlyEssentials: number;
	target: number;
	gap: number;
	/** Months to reach the target, 0 if already there, null if never */
	monthsToGoal: number | null;
	path: number[];
}

export function calculate(i: FundInput): FundResult {
	const monthlyEssentials = i.essentials.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
	const target = monthlyEssentials * i.months;
	const gap = Math.max(0, target - i.current);
	const r = i.rate / 100 / 12;
	let bal = i.current;
	const path = [bal];
	let monthsToGoal: number | null = gap <= 0 ? 0 : null;
	for (let m = 1; m <= 600 && monthsToGoal === null; m++) {
		bal = bal * (1 + r) + i.monthlySaving;
		path.push(bal);
		if (bal >= target - 1e-6) monthsToGoal = m;
		if (i.monthlySaving <= 0 && r === 0) break;
	}
	return { monthlyEssentials, target, gap, monthsToGoal, path };
}
