import { describe, expect, test } from 'bun:test';
import { calculate } from './calc';

const base = { price: 35_000, down: 5_000, tradeIn: 8_000, tradeInOwed: 0, taxRate: 7, fees: 500, rate: 7, months: 60 };

describe('car loan', () => {
	test('amount financed', () => {
		const r = calculate(base);
		expect(r.salesTax).toBeCloseTo(27_000 * 0.07, 9);
		expect(r.financed).toBeCloseTo(35_000 + 1_890 + 500 - 5_000 - 8_000, 9);
	});
	test('negative equity is rolled in', () => {
		const r = calculate({ ...base, tradeInOwed: 10_000 });
		expect(r.financed).toBeCloseTo(24_390 + 10_000, 9);
	});
	test('total cost = price + tax + fees + interest', () => {
		const r = calculate(base);
		expect(r.totalCost).toBeCloseTo(35_000 + r.salesTax + 500 + r.totalInterest, 6);
	});
	test('paid in cash', () => {
		const r = calculate({ ...base, down: 50_000 });
		expect(r.financed).toBe(0);
		expect(r.payment).toBe(0);
	});
});
