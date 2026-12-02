import { describe, expect, test } from 'bun:test';
import { fixedPayment, minimumPayments, paymentForMonths } from './calc';

describe('credit card payoff', () => {
	test('target months payment pays off in exactly that many months', () => {
		const p = paymentForMonths(5000, 22, 24);
		const r = fixedPayment(5000, 22, p);
		expect(r.months).toBe(24);
		expect(r.totalPaid - r.totalInterest).toBeCloseTo(5000, 4);
	});
	test('payment below interest never pays off', () => {
		const r = fixedPayment(10_000, 24, 150); // interest 200/month
		expect(r.months).toBeNull();
	});
	test('minimum payments take much longer than a fixed payment', () => {
		const min = minimumPayments(5000, 22, 1, 25);
		const fixed = fixedPayment(5000, 22, 200);
		expect(min.months!).toBeGreaterThan(fixed.months!);
		expect(min.totalInterest).toBeGreaterThan(fixed.totalInterest);
		expect(min.firstPayment).toBeCloseTo(Math.max(25, 5000 * (0.22 / 12) + 50), 9);
	});
	test('zero APR', () => {
		const r = fixedPayment(1200, 0, 100);
		expect(r.months).toBe(12);
		expect(r.totalInterest).toBe(0);
	});
});
