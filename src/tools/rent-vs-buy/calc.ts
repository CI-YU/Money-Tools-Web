/**
 * Rent vs buy: compares net worth after N years for a buyer and a renter who
 * start with the same cash and spend the same each month.
 *
 * - The buyer pays the down payment + closing costs up front, then mortgage,
 *   property tax, maintenance, insurance and other owner costs every month.
 * - The renter invests that same up-front cash instead, then pays rent.
 * - Each month, whoever has the lower housing cost invests the difference,
 *   so both spend exactly the same amount — a fair comparison.
 * - Buyer's net worth = home value after selling costs − mortgage balance + investments.
 * - Renter's net worth = investments.
 */
import { monthlyPayment } from '../mortgage-overpayment/calc';

export interface RentBuyInput {
	price: number;
	/** Down payment, percent of price */
	downPct: number;
	/** Mortgage rate, percent */
	rate: number;
	termYears: number;
	/** Property tax, percent of home value per year */
	propertyTaxPct: number;
	/** Maintenance, percent of home value per year */
	maintenancePct: number;
	/** Home insurance per year */
	insurance: number;
	/** HOA / service charge / other monthly owner costs */
	otherMonthly: number;
	/** Home price growth, percent per year */
	appreciation: number;
	/** Buying closing costs, percent of price */
	buyCostPct: number;
	/** Selling costs, percent of sale price */
	sellCostPct: number;
	rent: number;
	/** Rent increase, percent per year */
	rentIncrease: number;
	/** Investment return, percent per year */
	investReturn: number;
	years: number;
}

export interface YearSnapshot {
	year: number;
	homeValue: number;
	mortgageBalance: number;
	buyerNetWorth: number;
	renterNetWorth: number;
	ownerCostsYear: number;
	rentYear: number;
}

export interface RentBuyResult {
	upfront: number;
	mortgagePayment: number;
	firstMonthOwnerCost: number;
	firstMonthRent: number;
	rows: YearSnapshot[];
	buyerNetWorth: number;
	renterNetWorth: number;
	/** buyer − renter at the end */
	advantage: number;
	/** First year in which buying is ahead, or null */
	breakevenYear: number | null;
	totalOwnerCosts: number;
	totalRent: number;
}

export const MAX_YEARS = 40;

export function calculate(i: RentBuyInput): RentBuyResult {
	const years = Math.min(Math.max(Math.round(i.years), 1), MAX_YEARS);
	const down = (i.price * i.downPct) / 100;
	const loan = Math.max(0, i.price - down);
	const buyCost = (i.price * i.buyCostPct) / 100;
	const upfront = down + buyCost;
	const pay = loan > 0 ? monthlyPayment(loan, i.rate, i.termYears) : 0;
	const r = i.rate / 100 / 12;
	const homeGrowth = Math.pow(1 + i.appreciation / 100, 1 / 12);
	const invGrowth = Math.pow(1 + i.investReturn / 100, 1 / 12);

	let value = i.price;
	let bal = loan;
	let buyerInv = 0;
	let renterInv = upfront;
	let rent = i.rent;
	let ownerYear = 0;
	let rentYear = 0;
	let totalOwner = upfront;
	let totalRent = 0;
	let firstOwner = 0;
	const rows: YearSnapshot[] = [];

	for (let m = 1; m <= years * 12; m++) {
		// Costs this month (property tax & maintenance on the current value)
		let mortgage = 0;
		if (bal > 0.005) {
			const interest = bal * r;
			mortgage = Math.min(pay, bal + interest);
			bal = bal + interest - mortgage;
		}
		const owner = mortgage + (value * (i.propertyTaxPct + i.maintenancePct)) / 100 / 12 + i.insurance / 12 + i.otherMonthly;
		if (m === 1) firstOwner = owner;

		// Investments grow, then the cheaper side invests the difference
		buyerInv *= invGrowth;
		renterInv *= invGrowth;
		const diff = owner - rent;
		if (diff > 0) renterInv += diff;
		else buyerInv += -diff;

		ownerYear += owner;
		rentYear += rent;
		totalOwner += owner;
		totalRent += rent;
		value *= homeGrowth;

		if (m % 12 === 0) {
			const year = m / 12;
			rows.push({
				year,
				homeValue: value,
				mortgageBalance: Math.max(0, bal),
				buyerNetWorth: value * (1 - i.sellCostPct / 100) - Math.max(0, bal) + buyerInv,
				renterNetWorth: renterInv,
				ownerCostsYear: ownerYear,
				rentYear,
			});
			ownerYear = 0;
			rentYear = 0;
			rent *= 1 + i.rentIncrease / 100;
		}
	}

	const last = rows.at(-1)!;
	const be = rows.find((row) => row.buyerNetWorth >= row.renterNetWorth);
	return {
		upfront,
		mortgagePayment: pay,
		firstMonthOwnerCost: firstOwner,
		firstMonthRent: i.rent,
		rows,
		buyerNetWorth: last.buyerNetWorth,
		renterNetWorth: last.renterNetWorth,
		advantage: last.buyerNetWorth - last.renterNetWorth,
		breakevenYear: be ? be.year : null,
		totalOwnerCosts: totalOwner,
		totalRent,
	};
}
