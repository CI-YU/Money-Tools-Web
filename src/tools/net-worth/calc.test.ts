import { describe, expect, test } from 'bun:test';
import { netWorth } from './calc';

describe('net worth', () => {
	test('assets minus debts', () => {
		const r = netWorth({ assets: [10_000, 50_000, 300_000], debts: [220_000, 15_000] });
		expect(r.assets).toBe(360_000);
		expect(r.debts).toBe(235_000);
		expect(r.netWorth).toBe(125_000);
		expect(r.debtRatio).toBeCloseTo((235 / 360) * 100, 9);
	});
	test('negative net worth and no assets', () => {
		const r = netWorth({ assets: [0], debts: [30_000] });
		expect(r.netWorth).toBe(-30_000);
		expect(Number.isNaN(r.debtRatio)).toBe(true);
	});
});
