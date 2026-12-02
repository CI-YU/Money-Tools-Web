import type { RateStrings } from '../i18n';

const es: RateStrings = {
	takeHome: 'Ingresos netos que quieres al año',
	takeHomeHint: 'Después del impuesto sobre la renta: lo que te dejaría un sueldo equivalente',
	expenses: 'Gastos del negocio al año',
	expensesHint: 'Software, equipo, seguros, gestoría, seguro médico, pensión…',
	taxRate: 'Tipo impositivo sobre el beneficio',
	taxHint: 'Impuesto sobre la renta + cuota de autónomos / cotizaciones sociales',
	hoursPerWeek: 'Horas que trabajas a la semana',
	weeksOff: 'Semanas libres al año',
	weeksOffHint: 'Vacaciones, festivos y días de baja',
	billablePct: 'Parte facturable de tu tiempo',
	billableHint: 'El resto es administración, ventas, facturación y formación',
	buffer: 'Margen de seguridad',
	bufferHint: 'Para meses flojos y clientes que pagan tarde',
	hourly: 'Tarifa mínima por hora',
	daily: 'Tarifa por día (8 horas)',
	monthly: 'Facturación necesaria al mes',
	hours: 'Horas facturables al año',
	summary: 'Para obtener {takeHome} netos necesitas facturar {revenue} al año con {hours} horas facturables repartidas en {weeks} semanas de trabajo.',
	impossible: 'Con 0 horas facturables ninguna tarifa funciona: aumenta las horas, la parte facturable o las semanas de trabajo.',
	splitTitle: 'A dónde va cada año de facturación',
	partTakeHome: 'Ingresos netos',
	partTax: 'Impuestos',
	partExpenses: 'Gastos del negocio',
	partBuffer: 'Margen de seguridad',
	billableTitle: 'Tu tarifa según la parte facturable',
	billableCol: 'Parte facturable',
	hoursCol: 'Horas facturables / año',
	rateCol: 'Tarifa por hora',
};

export default es;
