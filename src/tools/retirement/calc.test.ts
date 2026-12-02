import { describe, expect, test } from 'bun:test';
import { calculate } from './calc';

const base = { age: 35, retireAge: 65, savings: 40_000, monthly: 600, contribGrowth: 0, returnPct: 7, inflation: 2.5, withdrawal: 4 };

describe('retirement', () => {
	test('no return, no inflation = sum of contributions', () => {
		const r = calculate({ ...base, returnPct: 0, inflation: 0 });
		expect(r.balance).toBeCloseTo(40_000 + 600 * 12 * 30, 6);
		expect(r.growth).toBeCloseTo(0, 6);
		expect(r.incomeReal).toBeCloseTo(r.balance * 0.04, 6);
	});
	test('real value is deflated', () => {
		const r = calculate(base);
		expect(r.real).toBeCloseTo(r.balance / 1.025 ** 30, 4);
		expect(r.rows).toHaveLength(31);
	});
	test('already at retirement age', () => {
		const r = calculate({ ...base, retireAge: 35 });
		expect(r.years).toBe(0);
		expect(r.balance).toBe(40_000);
	});
});
