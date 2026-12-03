/** What a pay raise is worth: new pay, the increase, and the raise after inflation. */
export interface RaiseInput {
	/** current yearly pay */
	salary: number;
	/** raise, percent */
	raise: number;
	/** inflation over the same year, percent */
	inflation: number;
	/** paid hours per week (for the hourly figure) */
	hours: number;
}

export interface RaiseResult {
	newSalary: number;
	increase: number;
	monthlyIncrease: number;
	/** real raise after inflation, percent */
	realRaise: number;
	oldHourly: number;
	newHourly: number;
	/** raise needed just to keep up with inflation */
	breakEven: number;
	/** pay after each of the next years with the same raise, nominal and in today's money */
	years: { year: number; pay: number; real: number }[];
}

export function payRaise(i: RaiseInput): RaiseResult {
	const newSalary = i.salary * (1 + i.raise / 100);
	const realRaise = ((1 + i.raise / 100) / (1 + i.inflation / 100) - 1) * 100;
	const hoursYear = i.hours * 52;
	const years = Array.from({ length: 5 }, (_, k) => {
		const pay = i.salary * Math.pow(1 + i.raise / 100, k + 1);
		return { year: k + 1, pay, real: pay / Math.pow(1 + i.inflation / 100, k + 1) };
	});
	return {
		newSalary,
		increase: newSalary - i.salary,
		monthlyIncrease: (newSalary - i.salary) / 12,
		realRaise,
		oldHourly: hoursYear > 0 ? i.salary / hoursYear : 0,
		newHourly: hoursYear > 0 ? newSalary / hoursYear : 0,
		breakEven: i.salary * (i.inflation / 100),
		years,
	};
}
