import { describe, expect, test } from 'bun:test';
import { calculate, requiredMonthly } from './calc';

describe('savings goal', () => {
	test('zero rate is simple division', () => {
		expect(requiredMonthly(12_000, 0, 24, 0)).toBeCloseTo(500, 9);
		expect(requiredMonthly(12_000, 2_000, 20, 0)).toBeCloseTo(500, 9);
	});
	test('reaches the goal exactly', () => {
		const r = calculate({ goal: 50_000, current: 5_000, months: 60, rate: 4.5 });
		expect(r.path.at(-1)!).toBeCloseTo(50_000, 6);
		expect(r.path.at(-1)! - 5_000).toBeCloseTo(r.totalDeposits + r.interest, 6);
	});
	test('already there', () => {
		const r = calculate({ goal: 10_000, current: 10_000, months: 12, rate: 3 });
		expect(r.alreadyThere).toBe(true);
		expect(r.monthly).toBe(0);
	});
	test('higher rate needs less per month', () => {
		expect(requiredMonthly(30_000, 0, 36, 5)).toBeLessThan(requiredMonthly(30_000, 0, 36, 1));
	});
});
