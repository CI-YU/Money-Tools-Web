import { describe, expect, test } from 'bun:test';
import { calculate, type RentBuyInput } from './calc';

const base: RentBuyInput = {
	price: 400_000, downPct: 20, rate: 6.5, termYears: 30,
	propertyTaxPct: 1.1, maintenancePct: 1, insurance: 1_500, otherMonthly: 0,
	appreciation: 3.5, buyCostPct: 3, sellCostPct: 6,
	rent: 2_200, rentIncrease: 3.5, investReturn: 6, years: 10,
};

describe('rent vs buy', () => {
	test('both sides spend the same money (identity with no growth or transaction costs)', () => {
		const r = calculate({ ...base, investReturn: 0, appreciation: 0, sellCostPct: 0, buyCostPct: 0 });
		const bal = r.rows.at(-1)!.mortgageBalance;
		// renter − buyer = everything the owner spent (incl. down payment) − rent − equity held
		expect(r.renterNetWorth - r.buyerNetWorth).toBeCloseTo(r.totalOwnerCosts - r.totalRent - (400_000 - bal), 4);
	});

	test('upfront cash and mortgage payment', () => {
		const r = calculate(base);
		expect(r.upfront).toBeCloseTo(80_000 + 12_000, 6);
		expect(r.mortgagePayment).toBeCloseTo(2022.62, 1);
		expect(r.rows).toHaveLength(10);
	});

	test('cheap rent + high rates favours renting short term', () => {
		const r = calculate({ ...base, rent: 1_200, years: 3 });
		expect(r.advantage).toBeLessThan(0);
	});

	test('expensive rent + long stay favours buying', () => {
		const r = calculate({ ...base, rent: 3_500, years: 25 });
		expect(r.advantage).toBeGreaterThan(0);
		expect(r.breakevenYear).not.toBeNull();
	});

	test('mortgage paid off before the end stops mortgage payments', () => {
		const r = calculate({ ...base, termYears: 10, years: 15 });
		expect(r.rows[9]!.mortgageBalance).toBeCloseTo(0, 2);
		expect(r.rows[14]!.mortgageBalance).toBe(0);
	});
});
