/** Should I refinance? Compare the current loan with a new one including closing costs. */
import { monthlyPayment } from '../mortgage-overpayment/calc';

export interface RefiInput {
	balance: number;
	/** current rate, percent */
	rate: number;
	/** years left on the current loan */
	years: number;
	newRate: number;
	newYears: number;
	/** closing costs and fees paid up front */
	costs: number;
}

export interface RefiResult {
	oldPayment: number;
	newPayment: number;
	monthlySaving: number;
	/** months until the monthly savings repay the costs (Infinity if never) */
	breakEven: number;
	/** remaining payments on the current loan */
	oldTotal: number;
	/** payments on the new loan plus costs */
	newTotal: number;
	/** oldTotal − newTotal (positive = refinancing saves money overall) */
	lifetimeSaving: number;
	oldInterest: number;
	newInterest: number;
}

export function refinance(i: RefiInput): RefiResult {
	const oldPayment = monthlyPayment(i.balance, i.rate, i.years);
	const newPayment = monthlyPayment(i.balance, i.newRate, i.newYears);
	const monthlySaving = oldPayment - newPayment;
	const breakEven = monthlySaving > 0 ? i.costs / monthlySaving : Infinity;
	const oldTotal = oldPayment * Math.round(i.years * 12);
	const newTotal = newPayment * Math.round(i.newYears * 12) + i.costs;
	return {
		oldPayment,
		newPayment,
		monthlySaving,
		breakEven,
		oldTotal,
		newTotal,
		lifetimeSaving: oldTotal - newTotal,
		oldInterest: oldTotal - i.balance,
		newInterest: newTotal - i.costs - i.balance,
	};
}
