/**
 * Retirement savings projection.
 * Nominal growth with monthly contributions that rise each year; results are also
 * shown in today's money by deflating with the inflation rate.
 */

export interface RetirementInput {
	age: number;
	retireAge: number;
	savings: number;
	monthly: number;
	/** Contribution increase per year, percent */
	contribGrowth: number;
	/** Nominal return, percent per year */
	returnPct: number;
	inflation: number;
	/** Safe withdrawal rate, percent */
	withdrawal: number;
}

export interface RetirementRow {
	age: number;
	balance: number;
	real: number;
	contributed: number;
}

export interface RetirementResult {
	years: number;
	balance: number;
	real: number;
	contributed: number;
	growth: number;
	/** Yearly income in today's money at the withdrawal rate */
	incomeReal: number;
	rows: RetirementRow[];
}

export function calculate(i: RetirementInput): RetirementResult {
	const years = Math.max(0, Math.round(i.retireAge - i.age));
	const g = Math.pow(1 + i.returnPct / 100, 1 / 12);
	let bal = i.savings;
	let contributed = i.savings;
	let monthly = i.monthly;
	const rows: RetirementRow[] = [{ age: i.age, balance: bal, real: bal, contributed }];
	for (let y = 1; y <= years; y++) {
		for (let m = 0; m < 12; m++) {
			bal = bal * g + monthly;
			contributed += monthly;
		}
		monthly *= 1 + i.contribGrowth / 100;
		rows.push({ age: i.age + y, balance: bal, real: bal / Math.pow(1 + i.inflation / 100, y), contributed });
	}
	const last = rows.at(-1)!;
	return {
		years,
		balance: last.balance,
		real: last.real,
		contributed: last.contributed,
		growth: last.balance - last.contributed,
		incomeReal: (last.real * i.withdrawal) / 100,
		rows,
	};
}
