import { describe, expect, test } from 'bun:test';
import { drawdown, sustainable } from './calc';

describe('withdrawal', () => {
	test('zero return, zero inflation: lasts savings / monthly', () => {
		const r = drawdown({ savings: 120_000, monthly: 1_000, ret: 0, inflation: 0 });
		expect(r.months).toBeCloseTo(120, 9);
		expect(r.withdrawn).toBeCloseTo(120_000, 6);
	});
	test('withdrawing less than the return lasts forever', () => {
		expect(drawdown({ savings: 1_000_000, monthly: 2_000, ret: 5, inflation: 0 }).months).toBe(Infinity);
	});
	test('inflation shortens how long it lasts', () => {
		const a = drawdown({ savings: 500_000, monthly: 2_500, ret: 5, inflation: 0 });
		const b = drawdown({ savings: 500_000, monthly: 2_500, ret: 5, inflation: 3 });
		expect(b.months).toBeLessThan(a.months);
	});
	test('sustainable withdrawal lasts the target and not much more', () => {
		const opts = { savings: 600_000, ret: 5, inflation: 2.5 };
		const m = sustainable(opts, 30);
		expect(drawdown({ ...opts, monthly: m }).months).toBeGreaterThanOrEqual(360 - 1e-6);
		expect(drawdown({ ...opts, monthly: m * 1.01 }).months).toBeLessThan(360);
	});
});
