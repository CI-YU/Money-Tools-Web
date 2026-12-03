/** 50/30/20-style budget: split take-home pay into needs, wants and savings. */
export interface BudgetInput {
	/** monthly take-home pay */
	income: number;
	/** percent for needs */
	needs: number;
	/** percent for wants */
	wants: number;
}

export interface BudgetResult {
	needs: number;
	wants: number;
	savings: number;
	/** percent left for savings and debt payoff */
	savingsPct: number;
	/** savings after 1, 5 and 10 years at the given yearly return */
	grown: (years: number, ret: number) => number;
}

export function budget(i: BudgetInput): BudgetResult {
	const savingsPct = 100 - i.needs - i.wants;
	const savings = (i.income * savingsPct) / 100;
	return {
		needs: (i.income * i.needs) / 100,
		wants: (i.income * i.wants) / 100,
		savings,
		savingsPct,
		grown: (years, ret) => {
			const r = Math.pow(1 + ret / 100, 1 / 12) - 1;
			const n = years * 12;
			return r === 0 ? savings * n : (savings * (Math.pow(1 + r, n) - 1)) / r;
		},
	};
}
