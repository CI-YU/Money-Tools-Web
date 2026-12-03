import { describe, expect, test } from 'bun:test';
import { payRaise } from './calc';

describe('pay raise', () => {
	test('60,000 with a 4% raise and 3% inflation', () => {
		const r = payRaise({ salary: 60_000, raise: 4, inflation: 3, hours: 40 });
		expect(r.newSalary).toBeCloseTo(62_400, 9);
		expect(r.monthlyIncrease).toBeCloseTo(200, 9);
		expect(r.realRaise).toBeCloseTo((1.04 / 1.03 - 1) * 100, 9);
		expect(r.newHourly).toBeCloseTo(62_400 / 2080, 9);
		expect(r.breakEven).toBeCloseTo(1800, 9);
		expect(r.years).toHaveLength(5);
	});
	test('raise below inflation is a real pay cut', () => {
		expect(payRaise({ salary: 50_000, raise: 2, inflation: 3, hours: 40 }).realRaise).toBeLessThan(0);
	});
});
