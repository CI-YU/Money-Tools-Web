import type { CarStrings } from '../i18n';

const es: CarStrings = {
	price: 'Precio del coche',
	down: 'Entrada',
	tradeIn: 'Valor de tu coche usado',
	tradeInOwed: 'Lo que aún debes de tu coche usado',
	tradeInOwedHint: 'Cualquier deuda que supere su valor se suma al nuevo préstamo',
	taxRate: 'Impuesto sobre la venta',
	taxHint: 'Se aplica al precio menos tu coche usado. Usa 0 si el impuesto está incluido en el precio.',
	fees: 'Gastos añadidos al préstamo',
	feesHint: 'Matriculación, gestión, gastos del concesionario',
	rate: 'Tipo de interés (TAE)',
	months: 'Plazo del préstamo',
	monthsUnit: 'meses',
	payment: 'Cuota mensual',
	financed: 'Importe financiado',
	totalInterest: 'Intereses totales',
	totalCost: 'Coste total del coche',
	summary: 'Financias {financed} (incluidos {tax} de impuestos y {fees} de gastos). A {term} pagas {interest} en intereses, así que el coche te cuesta {total} en total.',
	negative: 'Atención: se están sumando a este préstamo {amount} de deuda pendiente de tu coche usado que superan su valor.',
	termsTitle: 'Compara plazos del préstamo',
	termCol: 'Plazo',
};

export default es;
