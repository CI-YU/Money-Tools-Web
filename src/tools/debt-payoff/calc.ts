/**
 * Debt payoff planner: snowball vs avalanche vs minimum payments only.
 *
 * With a strategy, the total monthly payment stays constant at
 * (sum of all minimum payments + extra). Every debt gets its minimum; the rest
 * goes to the target debt. When a debt is paid off its minimum "rolls over"
 * to the next target.
 *   - avalanche: highest APR first (least interest)
 *   - snowball:  smallest balance first (quickest wins)
 * "Minimums only" pays each debt its own minimum with no extra and no rollover.
 */

export interface Debt {
	name: string;
	balance: number;
	/** APR in percent */
	apr: number;
	minPayment: number;
}

export type Strategy = 'avalanche' | 'snowball' | 'minimum';

export interface PlanResult {
	strategy: Strategy;
	/** null = never paid off within MAX_MONTHS */
	months: number | null;
	totalInterest: number;
	totalPaid: number;
	/** month each debt reached zero (same order as input), null if never */
	payoffMonth: (number | null)[];
	/** total remaining balance at the end of each month, index 0 = start */
	balances: number[];
}

export const MAX_MONTHS = 100 * 12;

export function order(debts: Debt[], strategy: Strategy): number[] {
	const idx = debts.map((_, i) => i);
	if (strategy === 'avalanche') return idx.sort((a, b) => debts[b]!.apr - debts[a]!.apr || debts[a]!.balance - debts[b]!.balance);
	if (strategy === 'snowball') return idx.sort((a, b) => debts[a]!.balance - debts[b]!.balance || debts[b]!.apr - debts[a]!.apr);
	return idx;
}

export function plan(debts: Debt[], extra: number, strategy: Strategy): PlanResult {
	const bal = debts.map((d) => Math.max(0, d.balance));
	const payoffMonth: (number | null)[] = bal.map((b) => (b <= 0.005 ? 0 : null));
	const budget = strategy === 'minimum' ? 0 : debts.reduce((a, d) => a + d.minPayment, 0) + extra;
	const targets = order(debts, strategy);
	const balances = [bal.reduce((a, b) => a + b, 0)];
	let totalInterest = 0;
	let totalPaid = 0;
	let month = 0;

	while (bal.some((b) => b > 0.005) && month < MAX_MONTHS) {
		month++;
		for (let i = 0; i < bal.length; i++) {
			if (bal[i]! <= 0.005) continue;
			const interest = (bal[i]! * debts[i]!.apr) / 100 / 12;
			bal[i]! += interest;
			totalInterest += interest;
		}
		let available = budget;
		// Minimums first
		for (let i = 0; i < bal.length; i++) {
			if (bal[i]! <= 0.005) continue;
			const pay = Math.min(debts[i]!.minPayment, bal[i]!);
			bal[i]! -= pay;
			totalPaid += pay;
			if (strategy !== 'minimum') available -= pay;
		}
		// Extra + rolled-over minimums to targets in order
		if (strategy !== 'minimum') {
			for (const i of targets) {
				if (available <= 0.005) break;
				if (bal[i]! <= 0.005) continue;
				const pay = Math.min(available, bal[i]!);
				bal[i]! -= pay;
				totalPaid += pay;
				available -= pay;
			}
		}
		for (let i = 0; i < bal.length; i++) {
			if (bal[i]! <= 0.005) {
				bal[i] = 0;
				if (payoffMonth[i] === null) payoffMonth[i] = month;
			}
		}
		balances.push(bal.reduce((a, b) => a + b, 0));
	}

	const done = bal.every((b) => b <= 0.005);
	return { strategy, months: done ? month : null, totalInterest, totalPaid, payoffMonth, balances };
}

/** Parse/serialise debts for the URL: name~balance~apr~min|… */
export function serialiseDebts(debts: Debt[]): string {
	return debts.map((d) => [d.name.replace(/[~|]/g, ' '), d.balance, d.apr, d.minPayment].join('~')).join('|');
}

export function parseDebts(s: string): Debt[] {
	return s
		.split('|')
		.map((part) => part.split('~'))
		.filter((p) => p.length === 4)
		.map(([name, b, a, m]) => ({ name: name!.slice(0, 40), balance: Number(b), apr: Number(a), minPayment: Number(m) }))
		.filter((d) => [d.balance, d.apr, d.minPayment].every(Number.isFinite))
		.slice(0, 12);
}
