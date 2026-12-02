/**
 * Compound interest with regular contributions.
 *
 * Model: the balance is simulated month by month. The nominal annual rate is
 * compounded `frequency` times a year; we convert it to the equivalent monthly
 * growth factor (1 + r/n)^(n/12) so any compounding frequency works with monthly
 * contributions. Contributions are added at the end of each month (an ordinary
 * annuity) or at the start (annuity due) when `contributeAtStart` is true.
 */

export const FREQUENCIES = {
	annually: 1,
	semiannually: 2,
	quarterly: 4,
	monthly: 12,
	daily: 365,
} as const;

export type Frequency = keyof typeof FREQUENCIES;

export interface CompoundInput {
	principal: number;
	monthlyContribution: number;
	/** Nominal annual rate in percent, e.g. 7 for 7% */
	annualRate: number;
	years: number;
	frequency: Frequency;
	/** Annual inflation in percent, for the "today's money" figure */
	inflation: number;
	/** Increase the monthly contribution by this percent each year */
	contributionGrowth: number;
	contributeAtStart: boolean;
}

export interface YearRow {
	year: number;
	contributions: number;
	interest: number;
	balance: number;
	/** cumulative */
	totalContributions: number;
	totalInterest: number;
	realBalance: number;
}

export interface CompoundResult {
	finalBalance: number;
	totalContributions: number;
	totalInterest: number;
	realBalance: number;
	rows: YearRow[];
}

export const MAX_YEARS = 100;

export function monthlyFactor(annualRate: number, frequency: Frequency): number {
	const n = FREQUENCIES[frequency];
	return Math.pow(1 + annualRate / 100 / n, n / 12);
}

export function calculate(input: CompoundInput): CompoundResult {
	const years = Math.min(Math.max(Math.round(input.years), 0), MAX_YEARS);
	const factor = monthlyFactor(input.annualRate, input.frequency);
	const inflation = 1 + input.inflation / 100;

	let balance = input.principal;
	let totalContributions = input.principal;
	let totalInterest = 0;
	let monthly = input.monthlyContribution;
	const rows: YearRow[] = [];

	for (let year = 1; year <= years; year++) {
		let yearContrib = 0;
		let yearInterest = 0;
		for (let m = 0; m < 12; m++) {
			if (input.contributeAtStart) {
				balance += monthly;
				yearContrib += monthly;
			}
			const interest = balance * (factor - 1);
			balance += interest;
			yearInterest += interest;
			if (!input.contributeAtStart) {
				balance += monthly;
				yearContrib += monthly;
			}
		}
		totalContributions += yearContrib;
		totalInterest += yearInterest;
		rows.push({
			year,
			contributions: yearContrib,
			interest: yearInterest,
			balance,
			totalContributions,
			totalInterest,
			realBalance: balance / Math.pow(inflation, year),
		});
		monthly *= 1 + input.contributionGrowth / 100;
	}

	return {
		finalBalance: balance,
		totalContributions,
		totalInterest,
		realBalance: balance / Math.pow(inflation, years),
		rows,
	};
}

/** Years until a balance doubles at this rate (exact, not the rule of 72). */
export function doublingYears(annualRate: number, frequency: Frequency): number | null {
	if (annualRate <= 0) return null;
	return Math.log(2) / (12 * Math.log(monthlyFactor(annualRate, frequency)));
}

/** Effective annual rate (APY) for a nominal rate and compounding frequency, in percent. */
export function effectiveAnnualRate(annualRate: number, frequency: Frequency): number {
	const n = FREQUENCIES[frequency];
	return (Math.pow(1 + annualRate / 100 / n, n) - 1) * 100;
}
