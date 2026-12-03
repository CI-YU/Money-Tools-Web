import { describe, expect, test } from 'bun:test';
import { refinance } from './calc';
import { monthlyPayment } from '../mortgage-overpayment/calc';

describe('refinance', () => {
	const base = { balance: 250_000, rate: 7, years: 25, newRate: 5.75, newYears: 25, costs: 5_000 };
	test('lower rate, same term: saves monthly and overall', () => {
		const r = refinance(base);
		expect(r.oldPayment).toBeCloseTo(monthlyPayment(250_000, 7, 25), 9);
		expect(r.monthlySaving).toBeGreaterThan(0);
		expect(r.breakEven).toBeCloseTo(5_000 / r.monthlySaving, 9);
		expect(r.lifetimeSaving).toBeCloseTo(r.oldTotal - r.newTotal, 9);
		expect(r.lifetimeSaving).toBeGreaterThan(0);
	});
	test('stretching the term lowers the payment but can cost more overall', () => {
		const r = refinance({ ...base, years: 15, newRate: 6.5, newYears: 30 });
		expect(r.monthlySaving).toBeGreaterThan(0);
		expect(r.lifetimeSaving).toBeLessThan(0);
	});
	test('no saving → never breaks even', () => {
		expect(refinance({ ...base, newRate: 8 }).breakEven).toBe(Infinity);
	});
});
