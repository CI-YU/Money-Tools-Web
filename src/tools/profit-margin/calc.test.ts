import { describe, expect, test } from 'bun:test';
import { fromMargin, fromMarkup, fromPrice, marginToMarkup, markupToMargin } from './calc';

describe('margin & markup', () => {
	test('cost 60, price 100', () => {
		const r = fromPrice(60, 100);
		expect(r.profit).toBe(40);
		expect(r.margin).toBeCloseTo(40, 9);
		expect(r.markup).toBeCloseTo(66.6667, 3);
	});
	test('target margin 40% on cost 60 → price 100', () => {
		expect(fromMargin(60, 40)!.price).toBeCloseTo(100, 9);
		expect(fromMargin(60, 100)).toBeNull();
	});
	test('markup 50% on 60 → 90 (margin 33.3%)', () => {
		const r = fromMarkup(60, 50);
		expect(r.price).toBeCloseTo(90, 9);
		expect(r.margin).toBeCloseTo(33.333, 2);
	});
	test('conversions', () => {
		expect(marginToMarkup(50)).toBeCloseTo(100, 9);
		expect(markupToMargin(100)).toBeCloseTo(50, 9);
		expect(markupToMargin(marginToMarkup(23))).toBeCloseTo(23, 9);
	});
});
