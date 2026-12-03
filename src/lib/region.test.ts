import { describe, expect, test } from 'bun:test';
import { amountScale, scaleAmount } from './region';

describe('example amounts in the visitor currency', () => {
	test('close currencies are left alone', () => {
		expect(amountScale('USD', 'GBP')).toBe(1);
		expect(amountScale('EUR', 'CHF')).toBe(1);
		expect(amountScale('USD', 'CAD')).toBe(1);
		expect(amountScale('BRL', 'EUR')).toBe(1); // never scales down
	});
	test('far currencies are rescaled and rounded to two significant figures', () => {
		const k = amountScale('USD', 'TWD');
		expect(scaleAmount(300000, k)).toBe(9300000);
		expect(scaleAmount(75, k)).toBe(2300);
		expect(scaleAmount(250000, amountScale('EUR', 'MXN'))).toBe(5400000);
	});
	test('zero and unknown currencies pass through', () => {
		expect(scaleAmount(0, 31)).toBe(0);
		expect(amountScale('USD', 'XYZ')).toBe(1);
	});
});
