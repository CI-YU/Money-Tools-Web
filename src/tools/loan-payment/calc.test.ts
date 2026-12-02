import { describe, expect, test } from 'bun:test';
import { calculate } from './calc';

describe('loan payment', () => {
	test('known value: 20k, 8%, 60 months ≈ 405.53', () => {
		const r = calculate({ amount: 20_000, rate: 8, months: 60 });
		expect(r.payment).toBeCloseTo(405.53, 2);
		expect(r.rows).toHaveLength(5);
		expect(r.rows.at(-1)!.balance).toBeCloseTo(0, 6);
	});
	test('principal sums to amount, interest = paid − amount', () => {
		const r = calculate({ amount: 15_000, rate: 11.5, months: 42 });
		expect(r.rows.reduce((a, y) => a + y.principal, 0)).toBeCloseTo(15_000, 6);
		expect(r.rows).toHaveLength(4);
		expect(r.totalInterest).toBeCloseTo(r.payment * 42 - 15_000, 4);
	});
	test('zero rate', () => {
		const r = calculate({ amount: 12_000, rate: 0, months: 24 });
		expect(r.payment).toBeCloseTo(500, 9);
		expect(r.totalInterest).toBeCloseTo(0, 9);
	});
});
