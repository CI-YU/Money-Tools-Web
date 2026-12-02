/** Maps tool id → its page component. Add one line per new tool. */
import CompoundInterest from './compound-interest/Page.astro';
import MortgageOverpayment from './mortgage-overpayment/Page.astro';
import RentVsBuy from './rent-vs-buy/Page.astro';
import Fire from './fire/Page.astro';
import DebtPayoff from './debt-payoff/Page.astro';
import FreelanceHourlyRate from './freelance-hourly-rate/Page.astro';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const TOOL_PAGES: Record<string, any> = {
	'compound-interest': CompoundInterest,
	'mortgage-overpayment': MortgageOverpayment,
	'rent-vs-buy': RentVsBuy,
	fire: Fire,
	'debt-payoff': DebtPayoff,
	'freelance-hourly-rate': FreelanceHourlyRate,
};
