import { describe, expect, test } from 'bun:test';
import { order, parseDebts, plan, serialiseDebts, type Debt } from './calc';

const debts: Debt[] = [
	{ name: 'Credit card', balance: 6000, apr: 22.9, minPayment: 180 },
	{ name: 'Car loan', balance: 12000, apr: 7.5, minPayment: 290 },
	{ name: 'Personal loan', balance: 4000, apr: 12, minPayment: 120 },
];

describe('debt payoff', () => {
	test('ordering', () => {
		expect(order(debts, 'avalanche')).toEqual([0, 2, 1]);
		expect(order(debts, 'snowball')).toEqual([2, 0, 1]);
	});

	test('single debt, no extra = standard amortization', () => {
		const r = plan([{ name: 'x', balance: 1000, apr: 12, minPayment: 100 }], 0, 'avalanche');
		// 1000 at 1%/month paying 100 → 11 months (last partial)
		expect(r.months).toBe(11);
		expect(r.totalPaid - r.totalInterest).toBeCloseTo(1000, 6);
	});

	test('avalanche never pays more interest than snowball', () => {
		const a = plan(debts, 300, 'avalanche');
		const s = plan(debts, 300, 'snowball');
		expect(a.totalInterest).toBeLessThanOrEqual(s.totalInterest + 1e-6);
		expect(a.totalPaid - a.totalInterest).toBeCloseTo(22_000, 4);
		expect(s.totalPaid - s.totalInterest).toBeCloseTo(22_000, 4);
	});

	test('extra payments beat minimums only', () => {
		const a = plan(debts, 300, 'avalanche');
		const m = plan(debts, 0, 'minimum');
		expect(a.months!).toBeLessThan(m.months!);
		expect(a.totalInterest).toBeLessThan(m.totalInterest);
	});

	test('snowball clears the smallest debt first', () => {
		const s = plan(debts, 300, 'snowball');
		expect(s.payoffMonth[2]!).toBeLessThan(s.payoffMonth[0]!);
	});

	test('payment below interest never finishes', () => {
		const r = plan([{ name: 'x', balance: 10_000, apr: 30, minPayment: 100 }], 0, 'avalanche');
		expect(r.months).toBeNull();
	});

	test('URL round trip', () => {
		expect(parseDebts(serialiseDebts(debts))).toEqual(debts);
		expect(parseDebts('garbage')).toEqual([]);
	});
});
