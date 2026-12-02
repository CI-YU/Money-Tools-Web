/**
 * Credit card payoff for a single card.
 * - fixed payment: how long and how much interest
 * - target months: the payment needed (standard amortization)
 * - minimum payments: payment = max(floor, interest + balance × min%), shrinking as the balance falls
 */
import { monthlyPayment } from '../mortgage-overpayment/calc';

export const MAX_MONTHS = 100 * 12;

export interface PayoffResult {
	/** null = never pays off */
	months: number | null;
	totalInterest: number;
	totalPaid: number;
	firstPayment: number;
	/** balance at month end, index 0 = start */
	balances: number[];
}

function run(balance: number, apr: number, pay: (bal: number, interest: number) => number): PayoffResult {
	const r = apr / 100 / 12;
	let bal = balance;
	let totalInterest = 0;
	let totalPaid = 0;
	let first = 0;
	const balances = [bal];
	let m = 0;
	while (bal > 0.005 && m < MAX_MONTHS) {
		m++;
		const interest = bal * r;
		bal += interest;
		totalInterest += interest;
		const p = Math.min(bal, pay(bal - interest, interest));
		if (m === 1) first = p;
		if (p <= interest - 1e-9 && m > 1 && balances.length > 2 && bal >= balances[balances.length - 2]!) {
			// not shrinking: stop early
			balances.push(bal - p);
			return { months: null, totalInterest, totalPaid: totalPaid + p, firstPayment: first, balances };
		}
		bal -= p;
		totalPaid += p;
		balances.push(Math.max(0, bal));
	}
	return { months: bal <= 0.005 ? m : null, totalInterest, totalPaid, firstPayment: first, balances };
}

export function fixedPayment(balance: number, apr: number, payment: number): PayoffResult {
	return run(balance, apr, () => payment);
}

/**
 * Typical card minimum (common in the US): this month's interest + a % of the balance,
 * but never less than a floor amount.
 */
export function minimumPayments(balance: number, apr: number, minPct: number, floor: number): PayoffResult {
	return run(balance, apr, (bal, interest) => Math.max(floor, interest + (bal * minPct) / 100));
}

export function paymentForMonths(balance: number, apr: number, months: number): number {
	return monthlyPayment(balance, apr, months / 12);
}
