import type { AffordStrings } from '../i18n';

const es: AffordStrings = {
	income: 'Ingresos del hogar al año',
	incomeHint: 'Los bancos españoles suelen usar los ingresos netos',
	debts: 'Otras cuotas de deuda al mes',
	debtsHint: 'Préstamo del coche, préstamo personal, tarjetas',
	down: 'Ahorros que aportas (entrada)',
	rate: 'Tipo de interés de la hipoteca',
	years: 'Plazo de la hipoteca',
	costs: 'IBI, seguros y gastos',
	costsHint: '% del precio de la vivienda al año',
	housingLimit: 'Límite para la vivienda',
	housingLimitHint: '% de los ingresos mensuales para hipoteca, IBI y seguros',
	debtLimit: 'Límite de endeudamiento total',
	debtLimitHint: '% de los ingresos mensuales para vivienda más otras deudas',
	price: 'Precio de vivienda que puedes pagar',
	loan: 'Importe de la hipoteca',
	payment: 'Gasto mensual en vivienda',
	dti: 'Tasa de endeudamiento',
	summaryHousing: 'Puedes permitirte una vivienda de unos {price}. El límite aquí es el gasto en vivienda, un {limit} de tus ingresos: {payment} al mes.',
	summaryDebt: 'Puedes permitirte una vivienda de unos {price}. El límite son tus otras deudas: el total de cuotas no debería superar el {limit} de tus ingresos, lo que deja {payment} al mes para la vivienda.',
	overLimit: 'Tus otras cuotas ya agotan el límite, así que con estos datos un banco no concedería la hipoteca. Lo que más ayuda es reducir deudas o aportar más ahorros.',
	breakdownTitle: 'Tu presupuesto mensual',
	loanPayment: 'Cuota de la hipoteca (capital e intereses)',
	monthlyCosts: 'IBI, seguros y gastos',
	left: 'Ingresos que quedan tras estos pagos',
	ratesTitle: 'Si cambian los tipos',
};

export default es;
