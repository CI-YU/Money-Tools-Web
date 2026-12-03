import { describe, expect, test } from 'bun:test';
import { budget } from './calc';

describe('budget', () => {
	test('50/30/20 of 4,000', () => {
		const r = budget({ income: 4000, needs: 50, wants: 30 });
		expect([r.needs, r.wants, r.savings, r.savingsPct]).toEqual([2000, 1200, 800, 20]);
	});
	test('savings growth with zero return is just the sum', () => {
		expect(budget({ income: 4000, needs: 50, wants: 30 }).grown(10, 0)).toBeCloseTo(96_000, 6);
	});
	test('growth with a return beats the plain sum', () => {
		expect(budget({ income: 4000, needs: 50, wants: 30 }).grown(10, 5)).toBeGreaterThan(96_000);
	});
});
