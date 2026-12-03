import { describe, expect, test } from 'bun:test';
import { affordable } from './calc';
import { monthlyPayment } from '../mortgage-overpayment/calc';

const base = { income: 90_000, debts: 400, down: 60_000, rate: 6.5, years: 30, costs: 1.5, housingLimit: 28, debtLimit: 36 };

describe('mortgage affordability', () => {
	test('housing payment uses exactly the binding budget', () => {
		const r = affordable(base);
		const budget = Math.min((7500 * 28) / 100, (7500 * 36) / 100 - 400); // 2100 vs 2300
		expect(r.limitedBy).toBe('housing');
		expect(r.housing).toBeCloseTo(budget, 6);
		expect(r.loan).toBeCloseTo(r.price - 60_000, 6);
		expect(r.loanPayment).toBeCloseTo(monthlyPayment(r.loan, 6.5, 30), 6);
	});
	test('large existing debts switch the limit to total debt', () => {
		const r = affordable({ ...base, debts: 1200 });
		expect(r.limitedBy).toBe('debt');
		expect(r.housing).toBeCloseTo(2700 - 1200, 6);
		expect(r.dti).toBeCloseTo(36, 6);
	});
	test('higher rate means a lower price', () => {
		expect(affordable({ ...base, rate: 7.5 }).price).toBeLessThan(affordable(base).price);
	});
	test('debts above the limit leave only the down payment (capped by running costs)', () => {
		const r = affordable({ ...base, debts: 5000 });
		expect(r.loan).toBe(0);
		expect(r.housing).toBeCloseTo(0, 9);
	});
	test('zero rate works', () => {
		const r = affordable({ ...base, rate: 0, costs: 0 });
		expect(r.price).toBeCloseTo(60_000 + 2100 * 360, 4);
	});
});
