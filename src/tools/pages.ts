/** Maps tool id → its page component. Add one line per new tool. */
import CompoundInterest from './compound-interest/Page.astro';
import MortgageOverpayment from './mortgage-overpayment/Page.astro';
import RentVsBuy from './rent-vs-buy/Page.astro';
import MortgageAffordability from './mortgage-affordability/Page.astro';
import InvestmentReturn from './investment-return/Page.astro';
import Refinance from './refinance/Page.astro';
import Withdrawal from './withdrawal/Page.astro';
import Budget from './budget/Page.astro';
import NetWorth from './net-worth/Page.astro';
import DebtToIncome from './debt-to-income/Page.astro';
import PayRaise from './pay-raise/Page.astro';
import Fire from './fire/Page.astro';
import DebtPayoff from './debt-payoff/Page.astro';
import FreelanceHourlyRate from './freelance-hourly-rate/Page.astro';
import LoanPayment from './loan-payment/Page.astro';
import CarLoan from './car-loan/Page.astro';
import SavingsGoal from './savings-goal/Page.astro';
import SalaryHourly from './salary-hourly/Page.astro';
import ProfitMargin from './profit-margin/Page.astro';
import Vat from './vat/Page.astro';
import CreditCardPayoff from './credit-card-payoff/Page.astro';
import Retirement from './retirement/Page.astro';
import Inflation from './inflation/Page.astro';
import EmergencyFund from './emergency-fund/Page.astro';
import BreakEven from './break-even/Page.astro';
import InvoiceGenerator from './invoice-generator/Page.astro';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const TOOL_PAGES: Record<string, any> = {
	'compound-interest': CompoundInterest,
	'mortgage-overpayment': MortgageOverpayment,
	'rent-vs-buy': RentVsBuy,
	'mortgage-affordability': MortgageAffordability,
	'investment-return': InvestmentReturn,
	refinance: Refinance,
	withdrawal: Withdrawal,
	budget: Budget,
	'net-worth': NetWorth,
	'debt-to-income': DebtToIncome,
	'pay-raise': PayRaise,
	fire: Fire,
	'debt-payoff': DebtPayoff,
	'freelance-hourly-rate': FreelanceHourlyRate,
	'loan-payment': LoanPayment,
	'car-loan': CarLoan,
	'savings-goal': SavingsGoal,
	'salary-hourly': SalaryHourly,
	'profit-margin': ProfitMargin,
	vat: Vat,
	'credit-card-payoff': CreditCardPayoff,
	retirement: Retirement,
	inflation: Inflation,
	'emergency-fund': EmergencyFund,
	'break-even': BreakEven,
	'invoice-generator': InvoiceGenerator,
};
