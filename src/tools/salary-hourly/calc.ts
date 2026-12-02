/** Convert pay between hourly, daily, weekly, monthly and yearly. */

export const PERIODS = ['hourly', 'daily', 'weekly', 'biweekly', 'monthly', 'yearly'] as const;
export type Period = (typeof PERIODS)[number];

export interface PayInput {
	amount: number;
	period: Period;
	hoursPerWeek: number;
	daysPerWeek: number;
	/** Paid weeks per year (52 for a salaried job with paid leave) */
	weeksPerYear: number;
}

export type PayResult = Record<Period, number> & { hoursPerYear: number };

export function convert(i: PayInput): PayResult {
	const hoursPerYear = i.hoursPerWeek * i.weeksPerYear;
	const hoursPerDay = i.daysPerWeek > 0 ? i.hoursPerWeek / i.daysPerWeek : 0;
	const perHour: Record<Period, number> = {
		hourly: 1,
		daily: hoursPerDay,
		weekly: i.hoursPerWeek,
		biweekly: i.hoursPerWeek * 2,
		monthly: hoursPerYear / 12,
		yearly: hoursPerYear,
	};
	const hourly = perHour[i.period] > 0 ? i.amount / perHour[i.period] : 0;
	const out = { hoursPerYear } as PayResult;
	for (const p of PERIODS) out[p] = hourly * perHour[p];
	return out;
}
