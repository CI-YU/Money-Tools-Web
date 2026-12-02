import { describe, expect, test } from 'bun:test';
import { calculate, doublingYears, effectiveAnnualRate, type CompoundInput } from './calc';

const base: CompoundInput = {
	principal: 0,
	monthlyContribution: 0,
	annualRate: 0,
	years: 10,
	frequency: 'monthly',
	inflation: 0,
	contributionGrowth: 0,
	contributeAtStart: false,
};

describe('compound interest', () => {
	test('lump sum, annual compounding matches P(1+r)^t', () => {
		const r = calculate({ ...base, principal: 10_000, annualRate: 5, frequency: 'annually' });
		expect(r.finalBalance).toBeCloseTo(10_000 * 1.05 ** 10, 6);
	});

	test('lump sum, monthly compounding matches P(1+r/12)^(12t)', () => {
		const r = calculate({ ...base, principal: 10_000, annualRate: 6 });
		expect(r.finalBalance).toBeCloseTo(10_000 * (1 + 0.06 / 12) ** 120, 6);
	});

	test('monthly contributions match the future value of an ordinary annuity', () => {
		const i = 0.06 / 12;
		const n = 120;
		const r = calculate({ ...base, monthlyContribution: 100, annualRate: 6 });
		expect(r.finalBalance).toBeCloseTo((100 * ((1 + i) ** n - 1)) / i, 6);
		expect(r.totalContributions).toBeCloseTo(12_000, 6);
	});

	test('contributing at the start of the month = annuity due', () => {
		const i = 0.06 / 12;
		const n = 120;
		const r = calculate({ ...base, monthlyContribution: 100, annualRate: 6, contributeAtStart: true });
		expect(r.finalBalance).toBeCloseTo(((100 * ((1 + i) ** n - 1)) / i) * (1 + i), 6);
	});

	test('zero rate just sums contributions', () => {
		const r = calculate({ ...base, principal: 1000, monthlyContribution: 50, years: 2 });
		expect(r.finalBalance).toBeCloseTo(2200, 9);
		expect(r.totalInterest).toBeCloseTo(0, 9);
	});

	test('balance = contributions + interest every year', () => {
		const r = calculate({ ...base, principal: 5000, monthlyContribution: 250, annualRate: 7.5, years: 30, contributionGrowth: 3 });
		for (const row of r.rows) {
			expect(row.balance).toBeCloseTo(row.totalContributions + row.totalInterest, 6);
		}
		expect(r.rows).toHaveLength(30);
	});

	test('inflation deflates the real balance', () => {
		const r = calculate({ ...base, principal: 10_000, annualRate: 5, frequency: 'annually', inflation: 5 });
		expect(r.realBalance).toBeCloseTo(10_000, 6);
	});

	test('contribution growth raises contributions each year', () => {
		const r = calculate({ ...base, monthlyContribution: 100, years: 2, contributionGrowth: 10 });
		expect(r.rows[0]!.contributions).toBeCloseTo(1200, 9);
		expect(r.rows[1]!.contributions).toBeCloseTo(1320, 9);
	});

	test('APY and doubling time', () => {
		expect(effectiveAnnualRate(12, 'monthly')).toBeCloseTo(12.6825, 3);
		expect(doublingYears(7.2, 'annually')).toBeCloseTo(Math.log(2) / Math.log(1.072), 9);
		expect(doublingYears(0, 'monthly')).toBeNull();
	});
});
