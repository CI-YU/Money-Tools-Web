/**
 * FIRE (financial independence, retire early).
 * All amounts are in today's money and the return is a *real* (after-inflation)
 * return, so the target doesn't need inflating.
 *
 * FIRE number = annual retirement spending ÷ safe withdrawal rate.
 * Each month the portfolio grows and (income − spending) / 12 is added.
 */

export interface FireInput {
	age: number;
	savings: number;
	/** Annual take-home income */
	income: number;
	/** Annual spending now */
	spending: number;
	/** Retirement spending as a percent of current spending */
	retirementPct: number;
	/** Real return, percent per year */
	realReturn: number;
	/** Safe withdrawal rate, percent */
	withdrawalRate: number;
}

export interface FireYear {
	year: number;
	age: number;
	portfolio: number;
}

export interface FireResult {
	target: number;
	annualSavings: number;
	/** percent of income saved */
	savingsRate: number;
	/** months until portfolio ≥ target, or null if not within MAX_YEARS */
	months: number | null;
	fireAge: number | null;
	rows: FireYear[];
	/** Passive income the current portfolio would support */
	currentPassive: number;
}

export const MAX_YEARS = 70;

export function fireTarget(spending: number, retirementPct: number, withdrawalRate: number) {
	return (spending * retirementPct) / 100 / (withdrawalRate / 100);
}

export function calculate(i: FireInput): FireResult {
	const target = fireTarget(i.spending, i.retirementPct, i.withdrawalRate);
	const annualSavings = i.income - i.spending;
	const savingsRate = i.income > 0 ? (annualSavings / i.income) * 100 : 0;
	const g = Math.pow(1 + i.realReturn / 100, 1 / 12);
	let p = i.savings;
	let months: number | null = p >= target ? 0 : null;
	const rows: FireYear[] = [{ year: 0, age: i.age, portfolio: p }];
	for (let m = 1; m <= MAX_YEARS * 12; m++) {
		p = p * g + annualSavings / 12;
		if (months === null && p >= target - 1e-6) months = m;
		if (m % 12 === 0) {
			rows.push({ year: m / 12, age: i.age + m / 12, portfolio: p });
			// Keep a few years after FI for the chart, then stop.
			if (months !== null && m / 12 >= Math.ceil(months / 12) + 5) break;
		}
		if (p < 0 && annualSavings <= 0) break;
	}
	return {
		target,
		annualSavings,
		savingsRate,
		months,
		fireAge: months === null ? null : i.age + months / 12,
		rows,
		currentPassive: (i.savings * i.withdrawalRate) / 100,
	};
}
