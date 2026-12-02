import { describe, expect, test } from 'bun:test';
import { calculate, monthlyPayment } from './calc';

const base = { balance: 200_000, rate: 6, years: 25, extraMonthly: 0, lumpSum: 0, extraYearly: 0 };

describe('mortgage overpayment', () => {
	test('standard payment formula', () => {
		// 200k, 6%, 25y → about 1288.60/month
		expect(monthlyPayment(200_000, 6, 25)).toBeCloseTo(1288.6, 1);
		expect(monthlyPayment(120_000, 0, 10)).toBeCloseTo(1000, 9);
	});

	test('no overpayment pays off exactly on term', () => {
		const r = calculate(base);
		expect(r.base.months).toBe(300);
		expect(r.over.months).toBe(300);
		expect(r.interestSaved).toBeCloseTo(0, 6);
		expect(r.base.totalPaid).toBeCloseTo(r.payment * 300, 2);
		expect(r.base.totalInterest).toBeCloseTo(r.payment * 300 - 200_000, 2);
	});

	test('extra monthly payment shortens the term and saves interest', () => {
		const r = calculate({ ...base, extraMonthly: 200 });
		expect(r.over.months).toBeLessThan(300);
		expect(r.monthsSaved).toBeGreaterThan(0);
		expect(r.interestSaved).toBeGreaterThan(0);
		// principal repaid is the same in both scenarios
		expect(r.over.totalPaid - r.over.totalInterest).toBeCloseTo(200_000, 2);
	});

	test('lump sum is applied immediately', () => {
		const r = calculate({ ...base, lumpSum: 20_000 });
		expect(r.over.totalPaid - r.over.totalInterest).toBeCloseTo(200_000, 2);
		expect(r.interestSaved).toBeGreaterThan(0);
	});

	test('lump sum larger than balance clears the loan', () => {
		const r = calculate({ ...base, lumpSum: 500_000 });
		expect(r.over.months).toBe(0);
		expect(r.over.totalInterest).toBe(0);
	});

	test('year-end balances fall to zero', () => {
		const r = calculate({ ...base, extraMonthly: 300 });
		expect(r.over.yearEnd.at(-1)).toBeCloseTo(0, 2);
		expect(r.base.yearEnd).toHaveLength(25);
	});
});
