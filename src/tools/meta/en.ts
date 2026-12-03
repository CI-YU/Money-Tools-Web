import type { LocaleMeta } from '../registry';

/**
 * English titles, descriptions and URL slugs. Every other language has the same
 * shape in ./<lang>.ts. Slugs are translated for SEO; keep them lowercase-hyphenated
 * and never change a published slug.
 */
const meta: LocaleMeta = {
	categories: {
		'personal-finance': 'personal-finance',
		freelance: 'freelance',
		tax: 'tax',
	},
	tools: {
		'compound-interest': {
			slug: 'compound-interest-calculator',
			title: 'Compound Interest Calculator',
			name: 'Compound interest',
			description: 'Free compound interest calculator with monthly contributions, compounding frequency and inflation. See your balance year by year — runs privately in your browser.',
		},
		'mortgage-overpayment': {
			slug: 'mortgage-overpayment-calculator',
			title: 'Mortgage Overpayment Calculator',
			name: 'Mortgage overpayment',
			description: 'See how much interest and time you save by overpaying your mortgage monthly, yearly or with a lump sum. Free, private, works with any currency.',
		},
		'rent-vs-buy': {
			slug: 'rent-vs-buy-calculator',
			title: 'Rent vs Buy Calculator',
			name: 'Rent vs buy',
			description: 'Should you rent or buy a home? Compare net worth over time with mortgage, taxes, maintenance, buying and selling costs, and investment returns.',
		},
		'mortgage-affordability': {
			slug: 'mortgage-affordability-calculator',
			title: 'Mortgage Affordability Calculator: How Much House Can I Afford?',
			name: 'Home affordability',
			description: 'See how much house you can afford from your income, debts, down payment and mortgage rate, using the 28/36 rule or your own limits. Free and private.',
		},
		'investment-return': {
			slug: 'roi-calculator',
			title: 'ROI & CAGR Calculator: Annual Return on an Investment',
			name: 'Investment return (ROI)',
			description: 'Work out the total return (ROI) and the compound annual growth rate (CAGR) of any investment from what you put in, what it is worth and how long you held it.',
		},
		'refinance': {
			slug: 'refinance-calculator',
			title: 'Refinance Calculator: Is It Worth Refinancing?',
			name: 'Refinance',
			description: 'Compare your current mortgage or loan with a new rate: monthly saving, break-even point after closing costs and total saving over the life of the loan.',
		},
		'withdrawal': {
			slug: 'retirement-withdrawal-calculator',
			title: 'Retirement Withdrawal Calculator: How Long Will My Money Last?',
			name: 'How long savings last',
			description: 'See how long your savings last with monthly withdrawals that rise with inflation, and how much you can take each month for 20 or 30 years.',
		},
		'budget': {
			slug: 'budget-calculator',
			title: '50/30/20 Budget Calculator',
			name: '50/30/20 budget',
			description: 'Split your take-home pay into needs, wants and savings with the 50/30/20 rule, or your own percentages, and see what the savings part adds up to.',
		},
		'net-worth': {
			slug: 'net-worth-calculator',
			title: 'Net Worth Calculator',
			name: 'Net worth',
			description: 'Add up what you own and what you owe to see your net worth, your debt-to-asset ratio and what your wealth is made of. Nothing is uploaded.',
		},
		'debt-to-income': {
			slug: 'debt-to-income-ratio-calculator',
			title: 'Debt-to-Income Ratio Calculator (DTI)',
			name: 'Debt-to-income ratio',
			description: 'Work out your debt-to-income ratio and housing ratio, see how far you are from a lender’s limit and how much monthly debt still fits.',
		},
		'pay-raise': {
			slug: 'pay-raise-calculator',
			title: 'Pay Raise Calculator: What Is My Raise Worth?',
			name: 'Pay raise',
			description: 'See your new salary, the extra per month and hour, and whether your raise beats inflation — plus your pay in five years in today’s money.',
		},
		'fire': {
			slug: 'fire-calculator',
			title: 'FIRE Calculator: When Can I Retire Early?',
			name: 'FIRE / early retirement',
			description: 'Find your FIRE number and how many years until financial independence based on income, spending, savings and the 4% rule. Free and private.',
		},
		'debt-payoff': {
			slug: 'debt-payoff-calculator',
			title: 'Debt Payoff Calculator: Snowball vs Avalanche',
			name: 'Debt payoff planner',
			description: 'Plan your way out of credit card and loan debt. Compare debt snowball vs avalanche, see your debt-free date and the interest you save.',
		},
		'freelance-hourly-rate': {
			slug: 'hourly-rate-calculator',
			title: 'Freelance Hourly Rate Calculator',
			name: 'Freelance hourly rate',
			description: 'Work out the minimum hourly and day rate to charge as a freelancer or contractor, from your target take-home pay, tax, expenses, time off and billable hours.',
		},
		'loan-payment': {
			slug: 'loan-calculator',
			title: 'Loan Payment Calculator',
			name: 'Loan payment',
			description: 'Calculate the monthly payment, total interest and amortization schedule for any fixed-rate loan — personal, student or business. Free and private.',
		},
		'car-loan': {
			slug: 'car-loan-calculator',
			title: 'Car Loan Calculator',
			name: 'Car loan',
			description: 'Estimate your monthly car payment with down payment, trade-in, sales tax and fees, and compare 24 to 84-month loan terms side by side.',
		},
		'savings-goal': {
			slug: 'savings-goal-calculator',
			title: 'Savings Goal Calculator',
			name: 'Savings goal',
			description: 'How much do you need to save each month to reach your goal? Includes current savings and interest, with a month-by-month chart.',
		},
		'salary-hourly': {
			slug: 'salary-to-hourly-calculator',
			title: 'Salary to Hourly Calculator',
			name: 'Salary ↔ hourly',
			description: 'Convert pay between hourly, daily, weekly, biweekly, monthly and yearly. Adjust hours per week and paid weeks to match your job.',
		},
		'profit-margin': {
			slug: 'profit-margin-calculator',
			title: 'Profit Margin & Markup Calculator',
			name: 'Margin & markup',
			description: 'Calculate profit margin and markup from cost and price, or find the price for a target margin. Includes a margin-to-markup conversion table.',
		},
		'vat': {
			slug: 'vat-calculator',
			title: 'VAT Calculator: Add or Remove VAT',
			name: 'VAT / GST',
			description: 'Add or remove VAT or GST at any rate, with standard rates for the UK, EU countries, Australia, Canada, Japan, Singapore, India and more.',
		},
		'credit-card-payoff': {
			slug: 'credit-card-payoff-calculator',
			title: 'Credit Card Payoff Calculator',
			name: 'Credit card payoff',
			description: 'See how long it takes to pay off a credit card and the interest you pay, with a fixed payment or target date, compared with minimum payments.',
		},
		'retirement': {
			slug: 'retirement-calculator',
			title: 'Retirement Savings Calculator',
			name: 'Retirement savings',
			description: 'Project your retirement savings and the yearly income they could provide, in future money and today’s money, with contributions, returns and inflation.',
		},
		'inflation': {
			slug: 'inflation-calculator',
			title: 'Inflation Calculator: Future Cost & Purchasing Power',
			name: 'Inflation',
			description: 'See what today’s prices will cost in the future and how inflation erodes the purchasing power of cash, plus your real return after inflation.',
		},
		'emergency-fund': {
			slug: 'emergency-fund-calculator',
			title: 'Emergency Fund Calculator',
			name: 'Emergency fund',
			description: 'How big should your emergency fund be? Add up essential monthly costs, choose months of cover and see how long it takes to build.',
		},
		'break-even': {
			slug: 'break-even-calculator',
			title: 'Break-Even Calculator',
			name: 'Break-even',
			description: 'Find the units and revenue you need each month to cover fixed and variable costs, and how many sales hit your profit target.',
		},
		'invoice-generator': {
			slug: 'invoice-generator',
			title: 'Free Invoice Generator (PDF)',
			name: 'Invoice generator',
			description: 'Create a professional invoice in your browser and save it as a PDF. Line items, tax and discount — no sign-up, nothing uploaded.',
		},
	},
};

export default meta;
