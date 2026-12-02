import { describe, expect, test } from 'bun:test';
import { convert } from './calc';

const base = { hoursPerWeek: 40, daysPerWeek: 5, weeksPerYear: 52 };

describe('salary ↔ hourly', () => {
	test('52,000 a year = 25/hour on 2080 hours', () => {
		const r = convert({ ...base, amount: 52_000, period: 'yearly' });
		expect(r.hourly).toBeCloseTo(25, 9);
		expect(r.daily).toBeCloseTo(200, 9);
		expect(r.weekly).toBeCloseTo(1000, 9);
		expect(r.biweekly).toBeCloseTo(2000, 9);
		expect(r.monthly).toBeCloseTo(52_000 / 12, 9);
		expect(r.hoursPerYear).toBe(2080);
	});
	test('round trip from hourly', () => {
		const r = convert({ ...base, amount: 30, period: 'hourly' });
		expect(convert({ ...base, amount: r.monthly, period: 'monthly' }).hourly).toBeCloseTo(30, 9);
	});
	test('unpaid weeks change the annual figure', () => {
		const r = convert({ ...base, weeksPerYear: 48, amount: 25, period: 'hourly' });
		expect(r.yearly).toBeCloseTo(48_000, 9);
	});
});
