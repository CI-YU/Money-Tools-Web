import { describe, expect, test } from 'bun:test';
import { calculate } from './calc';

describe('emergency fund', () => {
	test('target and months to goal', () => {
		const r = calculate({ essentials: [1500, 300, 500, 200], months: 6, current: 3000, monthlySaving: 500, rate: 0 });
		expect(r.monthlyEssentials).toBe(2500);
		expect(r.target).toBe(15_000);
		expect(r.gap).toBe(12_000);
		expect(r.monthsToGoal).toBe(24);
	});
	test('already funded', () => {
		expect(calculate({ essentials: [1000], months: 3, current: 5000, monthlySaving: 0, rate: 0 }).monthsToGoal).toBe(0);
	});
	test('no saving never reaches', () => {
		expect(calculate({ essentials: [1000], months: 3, current: 0, monthlySaving: 0, rate: 0 }).monthsToGoal).toBeNull();
	});
});
