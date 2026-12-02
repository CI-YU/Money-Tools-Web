import { describe, expect, test } from 'bun:test';
import { addDays, totals } from './calc';

describe('invoice totals', () => {
	test('lines, discount, tax', () => {
		const t = totals(
			[
				{ description: 'Design', quantity: 10, unitPrice: 85 },
				{ description: 'Hosting', quantity: 1, unitPrice: 49.99 },
			],
			50,
			20,
		);
		expect(t.lines).toEqual([850, 49.99]);
		expect(t.subtotal).toBe(899.99);
		expect(t.taxable).toBe(849.99);
		expect(t.tax).toBe(170);
		expect(t.total).toBe(1019.99);
	});
	test('discount cannot exceed subtotal; blanks count as 0', () => {
		const t = totals([{ description: '', quantity: NaN, unitPrice: 10 }], 100, 10);
		expect(t.subtotal).toBe(0);
		expect(t.total).toBe(0);
	});
	test('addDays', () => {
		expect(addDays('2026-01-31', 30)).toBe('2026-03-02');
		expect(addDays('bad', 30)).toBe('');
	});
});
