/** Debt-to-income ratio: monthly debt payments as a share of gross monthly income. */
export interface DtiInput {
	/** gross monthly income */
	income: number;
	/** housing payment (rent or mortgage incl. tax/insurance) */
	housing: number;
	/** all other monthly debt payments */
	other: number;
	/** lender's maximum total ratio, percent */
	limit: number;
}

export interface DtiResult {
	/** total debt payments ÷ income, percent */
	dti: number;
	/** housing ÷ income, percent */
	housingRatio: number;
	total: number;
	/** extra monthly payment that still fits under the limit (negative = over it) */
	room: number;
	band: 'good' | 'ok' | 'high' | 'over';
}

export function dti(i: DtiInput): DtiResult {
	const total = i.housing + i.other;
	const ratio = i.income > 0 ? (total / i.income) * 100 : Infinity;
	const room = (i.income * i.limit) / 100 - total;
	const band = ratio > i.limit ? 'over' : ratio > i.limit - 5 ? 'high' : ratio > i.limit - 15 ? 'ok' : 'good';
	return { dti: ratio, housingRatio: i.income > 0 ? (i.housing / i.income) * 100 : Infinity, total, room, band };
}
