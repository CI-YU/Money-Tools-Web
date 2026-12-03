import { describe, expect, test } from 'bun:test';
import { dti } from './calc';

describe('debt to income', () => {
	test('6,000 income, 1,500 housing, 450 other, 36% limit', () => {
		const r = dti({ income: 6000, housing: 1500, other: 450, limit: 36 });
		expect(r.dti).toBeCloseTo(32.5, 9);
		expect(r.housingRatio).toBeCloseTo(25, 9);
		expect(r.room).toBeCloseTo(210, 9);
		expect(r.band).toBe('high');
	});
	test('bands', () => {
		expect(dti({ income: 6000, housing: 900, other: 0, limit: 36 }).band).toBe('good');
		expect(dti({ income: 6000, housing: 1500, other: 0, limit: 36 }).band).toBe('ok');
		expect(dti({ income: 6000, housing: 2000, other: 400, limit: 36 }).band).toBe('over');
	});
});
