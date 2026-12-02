import { describe, expect, test } from 'bun:test';
import { vat } from './calc';

describe('VAT', () => {
	test('add 20%', () => {
		const r = vat(100, 20, 'add');
		expect(r.tax).toBeCloseTo(20, 9);
		expect(r.gross).toBeCloseTo(120, 9);
	});
	test('remove 20% divides by 1.2 (not × 0.8)', () => {
		const r = vat(120, 20, 'remove');
		expect(r.net).toBeCloseTo(100, 9);
		expect(r.tax).toBeCloseTo(20, 9);
	});
	test('round trip', () => {
		const a = vat(87.5, 19, 'add');
		expect(vat(a.gross, 19, 'remove').net).toBeCloseTo(87.5, 9);
	});
});
