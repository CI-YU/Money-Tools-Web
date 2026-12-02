import { describe, expect, test } from 'bun:test';
import { calculate, fireTarget, type FireInput } from './calc';

const base: FireInput = { age: 30, savings: 50_000, income: 80_000, spending: 50_000, retirementPct: 100, realReturn: 5, withdrawalRate: 4 };

describe('FIRE', () => {
	test('target is spending / withdrawal rate (25x at 4%)', () => {
		expect(fireTarget(40_000, 100, 4)).toBe(1_000_000);
		expect(fireTarget(40_000, 80, 4)).toBe(800_000);
		expect(calculate(base).target).toBe(1_250_000);
	});

	test('savings rate', () => {
		expect(calculate(base).savingsRate).toBeCloseTo(37.5, 9);
	});

	test('already FI', () => {
		const r = calculate({ ...base, savings: 2_000_000 });
		expect(r.months).toBe(0);
		expect(r.fireAge).toBe(30);
	});

	test('zero return: years = (target − savings) / annual savings', () => {
		const r = calculate({ ...base, realReturn: 0, savings: 0, income: 60_000, spending: 40_000 });
		// target 1,000,000 / 20,000 = 50 years
		expect(r.months).toBe(600);
	});

	test('never reaches FI when spending ≥ income and no growth', () => {
		const r = calculate({ ...base, realReturn: 0, income: 50_000 });
		expect(r.months).toBeNull();
	});

	test('higher return gets there sooner', () => {
		const a = calculate(base).months!;
		const b = calculate({ ...base, realReturn: 7 }).months!;
		expect(b).toBeLessThan(a);
	});
});
