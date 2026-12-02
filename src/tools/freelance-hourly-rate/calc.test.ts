import { describe, expect, test } from 'bun:test';
import { calculate, type RateInput } from './calc';

const base: RateInput = { takeHome: 60_000, expenses: 10_000, taxRate: 25, weeksOff: 6, hoursPerWeek: 40, billablePct: 65, buffer: 10 };

describe('freelance hourly rate', () => {
	test('worked example', () => {
		const r = calculate(base);
		expect(r.profit).toBeCloseTo(80_000, 9);
		expect(r.tax).toBeCloseTo(20_000, 9);
		expect(r.revenue).toBeCloseTo(99_000, 9);
		expect(r.workingWeeks).toBe(46);
		expect(r.billableHours).toBeCloseTo(1196, 9);
		expect(r.hourly).toBeCloseTo(99_000 / 1196, 9);
		expect(r.daily).toBeCloseTo((99_000 / 1196) * 8, 9);
	});

	test('revenue splits into take-home + tax + expenses + buffer', () => {
		const r = calculate(base);
		expect(60_000 + r.tax + 10_000 + r.bufferAmount).toBeCloseTo(r.revenue, 9);
	});

	test('no billable hours → infinite rate', () => {
		expect(calculate({ ...base, billablePct: 0 }).hourly).toBe(Infinity);
	});

	test('zero tax and buffer: rate = (take-home + expenses) / hours', () => {
		const r = calculate({ ...base, taxRate: 0, buffer: 0, billablePct: 100, weeksOff: 2, hoursPerWeek: 40 });
		expect(r.hourly).toBeCloseTo(70_000 / 2000, 9);
	});
});
