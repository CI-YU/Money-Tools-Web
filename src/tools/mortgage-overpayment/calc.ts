/**
 * Mortgage overpayment: how much interest and time extra payments save on a
 * fixed-rate repayment mortgage. The regular payment stays the same; every
 * overpayment goes straight to principal, so the loan ends earlier.
 */

export interface MortgageInput {
	balance: number;
	/** Annual rate in percent */
	rate: number;
	/** Remaining term in years */
	years: number;
	/** Extra paid every month */
	extraMonthly: number;
	/** One-off overpayment made today */
	lumpSum: number;
	/** Extra paid once a year, in each anniversary month */
	extraYearly: number;
}

export interface Schedule {
	months: number;
	totalInterest: number;
	totalPaid: number;
	/** Balance at the end of each year (index 0 = year 1) */
	yearEnd: number[];
	/** Interest paid in each year */
	yearInterest: number[];
}

export interface MortgageResult {
	payment: number;
	base: Schedule;
	over: Schedule;
	monthsSaved: number;
	interestSaved: number;
}

export const MAX_MONTHS = 50 * 12;

export function monthlyPayment(balance: number, rate: number, years: number): number {
	const n = Math.round(years * 12);
	if (n <= 0) return balance;
	const r = rate / 100 / 12;
	if (r === 0) return balance / n;
	return (balance * r) / (1 - Math.pow(1 + r, -n));
}

function simulate(balance: number, rate: number, payment: number, extraMonthly: number, extraYearly: number): Schedule {
	const r = rate / 100 / 12;
	let bal = balance;
	let months = 0;
	let totalInterest = 0;
	let totalPaid = 0;
	const yearEnd: number[] = [];
	const yearInterest: number[] = [];
	let yi = 0;
	while (bal > 0.005 && months < MAX_MONTHS) {
		months++;
		const interest = bal * r;
		let pay = payment + extraMonthly + (months % 12 === 0 ? extraYearly : 0);
		pay = Math.min(pay, bal + interest);
		bal = bal + interest - pay;
		totalInterest += interest;
		totalPaid += pay;
		yi += interest;
		if (months % 12 === 0) {
			yearEnd.push(Math.max(0, bal));
			yearInterest.push(yi);
			yi = 0;
		}
	}
	if (months % 12 !== 0) {
		yearEnd.push(Math.max(0, bal));
		yearInterest.push(yi);
	}
	return { months, totalInterest, totalPaid, yearEnd, yearInterest };
}

export function calculate(input: MortgageInput): MortgageResult {
	const payment = monthlyPayment(input.balance, input.rate, input.years);
	const base = simulate(input.balance, input.rate, payment, 0, 0);
	const start = Math.max(0, input.balance - input.lumpSum);
	const over = simulate(start, input.rate, payment, input.extraMonthly, input.extraYearly);
	over.totalPaid += Math.min(input.lumpSum, input.balance);
	return {
		payment,
		base,
		over,
		monthsSaved: base.months - over.months,
		interestSaved: base.totalInterest - over.totalInterest,
	};
}
