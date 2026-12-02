import { describe, expect, test } from 'bun:test';
import { doublingYears, project, realReturn } from './calc';

describe('inflation', () => {
	test('future cost and purchasing power', () => {
		const rows = project(100, 3, 10);
		expect(rows).toHaveLength(11);
		expect(rows[10]!.futureCost).toBeCloseTo(100 * 1.03 ** 10, 9);
		expect(rows[10]!.purchasingPower).toBeCloseTo(100 / 1.03 ** 10, 9);
	});
	test('doubling', () => {
		expect(doublingYears(7)!).toBeCloseTo(10.24, 2);
		expect(doublingYears(0)).toBeNull();
	});
	test('real return', () => {
		expect(realReturn(5, 3)).toBeCloseTo(1.9417, 3);
	});
});
