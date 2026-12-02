/**
 * Savings goal: monthly deposit needed to reach a target.
 * FV = PV(1+i)^n + PMT((1+i)^n − 1)/i, solved for PMT (deposits at month end).
 */

export interface GoalInput {
	goal: number;
	current: number;
	months: number;
	/** Annual return, percent (compounded monthly) */
	rate: number;
}

export interface GoalResult {
	monthly: number;
	totalDeposits: number;
	interest: number;
	/** Already enough: current savings will grow past the goal */
	alreadyThere: boolean;
	/** balance at end of each month, index 0 = start */
	path: number[];
	/** of which deposits (incl. current savings) */
	depositsPath: number[];
}

export function requiredMonthly(goal: number, current: number, months: number, rate: number): number {
	const n = Math.max(1, Math.round(months));
	const i = rate / 100 / 12;
	const grown = current * Math.pow(1 + i, n);
	const remaining = goal - grown;
	if (remaining <= 0) return 0;
	return i === 0 ? remaining / n : (remaining * i) / (Math.pow(1 + i, n) - 1);
}

export function calculate(g: GoalInput): GoalResult {
	const n = Math.max(1, Math.round(g.months));
	const i = g.rate / 100 / 12;
	const monthly = requiredMonthly(g.goal, g.current, n, g.rate);
	const path = [g.current];
	const depositsPath = [g.current];
	let bal = g.current;
	let dep = g.current;
	for (let m = 1; m <= n; m++) {
		bal = bal * (1 + i) + monthly;
		dep += monthly;
		path.push(bal);
		depositsPath.push(dep);
	}
	return {
		monthly,
		totalDeposits: monthly * n,
		interest: bal - g.current - monthly * n,
		alreadyThere: monthly === 0,
		path,
		depositsPath,
	};
}
