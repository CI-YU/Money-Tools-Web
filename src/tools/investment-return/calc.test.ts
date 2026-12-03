import { describe, expect, test } from 'bun:test';
import { investmentReturn } from './calc';

describe('investment return', () => {
	test('10k → 20k in 10 years: ROI 100%, CAGR ≈ 7.177%', () => {
		const r = investmentReturn({ start: 10_000, end: 20_000, years: 10 });
		expect(r.gain).toBe(10_000);
		expect(r.roi).toBeCloseTo(100, 9);
		expect(r.cagr).toBeCloseTo(7.1773, 3);
		expect(r.path.at(-1)!).toBeCloseTo(20_000, 6);
		expect(r.doubling).toBeCloseTo(10, 6);
	});
	test('loss gives a negative CAGR', () => {
		const r = investmentReturn({ start: 10_000, end: 8_000, years: 2 });
		expect(r.cagr).toBeCloseTo((Math.sqrt(0.8) - 1) * 100, 9);
		expect(r.doubling).toBe(Infinity);
	});
	test('fractional years', () => {
		const r = investmentReturn({ start: 1000, end: 1100, years: 0.5 });
		expect(r.cagr).toBeCloseTo(21, 6);
	});
});
