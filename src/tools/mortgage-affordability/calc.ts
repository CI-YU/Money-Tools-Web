/**
 * How much home can I afford? Lenders cap two ratios of monthly income:
 *  - housing costs (loan payment + property tax/insurance) ≤ housingLimit %
 *  - all debt payments (housing + existing debts) ≤ debtLimit %
 * The lower budget wins. Solve price P from: pmt(P − down) + P·tax = budget.
 */
import { monthlyPayment } from '../mortgage-overpayment/calc';

export interface AffordInput {
	/** yearly household income */
	income: number;
	/** existing monthly debt payments (cards, car, student loans) */
	debts: number;
	down: number;
	/** mortgage rate, percent */
	rate: number;
	years: number;
	/** property tax + insurance + fees, percent of price per year */
	costs: number;
	/** max housing costs, percent of monthly income */
	housingLimit: number;
	/** max total debt payments, percent of monthly income */
	debtLimit: number;
}

export interface AffordResult {
	price: number;
	loan: number;
	/** loan payment (principal + interest) */
	loanPayment: number;
	/** property tax + insurance per month */
	monthlyCosts: number;
	/** total monthly housing payment */
	housing: number;
	/** which ratio limits the budget */
	limitedBy: 'housing' | 'debt';
	/** total debt payments as % of income at that price */
	dti: number;
}

export function affordable(i: AffordInput): AffordResult {
	const monthlyIncome = i.income / 12;
	const byHousing = (monthlyIncome * i.housingLimit) / 100;
	const byDebt = (monthlyIncome * i.debtLimit) / 100 - i.debts;
	const budget = Math.max(0, Math.min(byHousing, byDebt));
	const limitedBy = byDebt < byHousing ? 'debt' : 'housing';
	const k = monthlyPayment(1, i.rate, i.years); // payment per 1 unit borrowed
	const t = i.costs / 100 / 12; // monthly costs per 1 unit of price
	let price = (budget + i.down * k) / (k + t);
	if (price < i.down) price = t > 0 ? Math.min(i.down, budget / t) : i.down; // no loan needed
	const loan = Math.max(0, price - i.down);
	const loanPayment = loan * k;
	const monthlyCosts = price * t;
	const housing = loanPayment + monthlyCosts;
	const dti = monthlyIncome > 0 ? ((housing + i.debts) / monthlyIncome) * 100 : 0;
	return { price, loan, loanPayment, monthlyCosts, housing, limitedBy, dti };
}
