/** Fixed-rate amortizing loan: payment, total interest and yearly schedule. */
import { monthlyPayment } from '../mortgage-overpayment/calc';

export interface LoanInput {
	amount: number;
	/** APR, percent */
	rate: number;
	months: number;
}

export interface LoanYear {
	year: number;
	principal: number;
	interest: number;
	balance: number;
}

export interface LoanResult {
	payment: number;
	totalInterest: number;
	totalPaid: number;
	rows: LoanYear[];
}

export function calculate(i: LoanInput): LoanResult {
	const n = Math.max(1, Math.round(i.months));
	const payment = monthlyPayment(i.amount, i.rate, n / 12);
	const r = i.rate / 100 / 12;
	let bal = i.amount;
	let totalInterest = 0;
	let yp = 0;
	let yi = 0;
	const rows: LoanYear[] = [];
	for (let m = 1; m <= n; m++) {
		const interest = bal * r;
		const principal = m === n ? bal : payment - interest;
		bal -= principal;
		totalInterest += interest;
		yp += principal;
		yi += interest;
		if (m % 12 === 0 || m === n) {
			rows.push({ year: Math.ceil(m / 12), principal: yp, interest: yi, balance: Math.max(0, bal) });
			yp = 0;
			yi = 0;
		}
	}
	return { payment, totalInterest, totalPaid: i.amount + totalInterest, rows };
}
