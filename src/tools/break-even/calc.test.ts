import { describe, expect, test } from 'bun:test';
import { calculate, profitAt } from './calc';

describe('break-even', () => {
	test('basic', () => {
		const i = { fixed: 5000, price: 50, variable: 20, targetProfit: 3000 };
		const r = calculate(i);
		expect(r.contribution).toBe(30);
		expect(r.contributionMargin).toBeCloseTo(60, 9);
		expect(r.units).toBeCloseTo(166.667, 3);
		expect(r.revenue).toBeCloseTo(8333.33, 2);
		expect(r.unitsForTarget).toBeCloseTo(266.667, 3);
		expect(profitAt(i, r.units!)).toBeCloseTo(0, 9);
	});
	test('price below variable cost never breaks even', () => {
		expect(calculate({ fixed: 100, price: 10, variable: 12, targetProfit: 0 }).units).toBeNull();
	});
});
