/**
 * Car loan: amount financed from price, down payment, trade-in, sales tax and fees.
 * Sales tax is charged on (price − trade-in value), as in most US states; set the
 * tax rate to 0 where tax is already included in the price.
 */
import { monthlyPayment } from '../mortgage-overpayment/calc';

export interface CarInput {
	price: number;
	down: number;
	tradeIn: number;
	/** Still owed on the trade-in (negative equity is rolled into the loan) */
	tradeInOwed: number;
	/** Sales tax, percent */
	taxRate: number;
	/** Fees added to the loan (registration, documentation…) */
	fees: number;
	/** APR, percent */
	rate: number;
	months: number;
}

export interface CarResult {
	salesTax: number;
	financed: number;
	payment: number;
	totalInterest: number;
	/** Everything paid: down payment + all loan payments + trade-in equity used */
	totalCost: number;
}

export function calculate(i: CarInput): CarResult {
	const taxable = Math.max(0, i.price - i.tradeIn);
	const salesTax = (taxable * i.taxRate) / 100;
	const financed = Math.max(0, i.price + salesTax + i.fees - i.down - i.tradeIn + i.tradeInOwed);
	const months = Math.max(1, Math.round(i.months));
	const payment = financed > 0 ? monthlyPayment(financed, i.rate, months / 12) : 0;
	const totalInterest = payment * months - financed;
	return {
		salesTax,
		financed,
		payment,
		totalInterest,
		totalCost: i.down + payment * months + (i.tradeIn - i.tradeInOwed),
	};
}

export const TERMS = [24, 36, 48, 60, 72, 84];
