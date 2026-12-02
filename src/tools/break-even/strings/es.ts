import type { BreakEvenStrings } from '../i18n';

const es: BreakEvenStrings = {
	fixed: 'Costes fijos al mes',
	fixedHint: 'Alquiler, sueldos, software, seguros: costes que no cambian con las ventas',
	price: 'Precio por unidad',
	priceHint: 'Por producto, cliente, sesión u hora',
	variable: 'Coste variable por unidad',
	variableHint: 'Materiales, envíos, comisiones de cobro, comisiones de venta',
	target: 'Beneficio mensual objetivo',
	units: 'Unidades de equilibrio / mes',
	revenue: 'Ingresos de equilibrio / mes',
	contribution: 'Margen de contribución por unidad',
	unitsTarget: 'Unidades para tu beneficio objetivo',
	summary: 'Cada venta aporta {contribution} ({margin} del precio) a cubrir los costes fijos. Necesitas {units} unidades ({revenue}) al mes para alcanzar el punto de equilibrio y {unitsTarget} unidades ({revenueTarget}) para ganar {target} de beneficio.',
	impossible: 'El precio no cubre el coste variable, así que cuantas más ventas, más pérdidas. Sube el precio o reduce los costes variables.',
	chartTitle: 'Ingresos frente a costes totales',
	revenueLine: 'Ingresos',
	costLine: 'Costes totales',
	unitsAxis: 'Unidades',
	priceTitle: 'Punto de equilibrio con otros precios',
	priceCol: 'Precio',
	unitsCol: 'Unidades de equilibrio',
};

export default es;
