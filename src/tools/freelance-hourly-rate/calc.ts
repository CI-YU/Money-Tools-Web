/**
 * Freelance hourly rate: work backwards from the take-home pay you want.
 *
 *   profit before tax  = take-home ÷ (1 − tax rate)
 *   revenue needed     = profit + business expenses
 *   with buffer        = revenue × (1 + buffer %)
 *   billable hours     = working weeks × hours per week × billable %
 *   hourly rate        = revenue with buffer ÷ billable hours
 */

export interface RateInput {
	/** Yearly take-home pay you want, after income tax */
	takeHome: number;
	/** Yearly business expenses: software, equipment, insurance, accounting, retirement contributions… */
	expenses: number;
	/** Effective tax rate on profit, percent (income tax + self-employment / social contributions) */
	taxRate: number;
	/** Weeks off per year: vacation, public holidays, sick days */
	weeksOff: number;
	hoursPerWeek: number;
	/** Share of working hours you can bill to clients, percent */
	billablePct: number;
	/** Safety margin for slow months and late payers, percent */
	buffer: number;
}

export interface RateResult {
	profit: number;
	tax: number;
	revenue: number;
	bufferAmount: number;
	billableHours: number;
	workingWeeks: number;
	hourly: number;
	daily: number;
	weekly: number;
	monthlyRevenue: number;
}

export function calculate(i: RateInput): RateResult {
	const tax = Math.min(Math.max(i.taxRate, 0), 95) / 100;
	const profit = i.takeHome / (1 - tax);
	const revenueBase = profit + i.expenses;
	const bufferAmount = revenueBase * (i.buffer / 100);
	const revenue = revenueBase + bufferAmount;
	const workingWeeks = Math.max(0, 52 - i.weeksOff);
	const billableHours = workingWeeks * i.hoursPerWeek * (i.billablePct / 100);
	const hourly = billableHours > 0 ? revenue / billableHours : Infinity;
	return {
		profit,
		tax: profit - i.takeHome,
		revenue,
		bufferAmount,
		billableHours,
		workingWeeks,
		hourly,
		daily: hourly * 8,
		weekly: workingWeeks > 0 ? revenue / workingWeeks : Infinity,
		monthlyRevenue: revenue / 12,
	};
}
