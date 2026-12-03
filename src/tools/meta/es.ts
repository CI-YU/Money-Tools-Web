import type { LocaleMeta } from '../registry';

/** Spanish titles, descriptions and URL slugs. Never change a published slug. */
const meta: LocaleMeta = {
	categories: {
		'personal-finance': 'finanzas-personales',
		freelance: 'autonomos',
		tax: 'impuestos',
	},
	tools: {
		'compound-interest': {
			slug: 'calculadora-interes-compuesto',
			title: 'Calculadora de interés compuesto',
			name: 'Interés compuesto',
			description: 'Calculadora gratuita de interés compuesto con aportaciones mensuales, frecuencia de capitalización e inflación. Mira tu saldo año a año, de forma privada en tu navegador.',
		},
		'mortgage-overpayment': {
			slug: 'calculadora-amortizacion-anticipada-hipoteca',
			title: 'Calculadora de amortización anticipada de hipoteca',
			name: 'Amortización anticipada',
			description: 'Descubre cuántos intereses y cuánto tiempo ahorras amortizando tu hipoteca cada mes, cada año o con un pago único. Gratis, privada y válida para cualquier moneda.',
		},
		'rent-vs-buy': {
			slug: 'calculadora-alquilar-o-comprar',
			title: 'Calculadora: ¿alquilar o comprar vivienda?',
			name: 'Alquilar o comprar',
			description: '¿Te conviene alquilar o comprar una vivienda? Compara tu patrimonio a lo largo del tiempo con hipoteca, impuestos, mantenimiento, gastos de compraventa y rentabilidad de la inversión.',
		},
		'mortgage-affordability': {
			slug: 'calculadora-cuanta-hipoteca-puedo-pagar',
			title: 'Calculadora: ¿cuánta hipoteca puedo pagar?',
			name: 'Cuánta vivienda puedo pagar',
			description: 'Calcula qué precio de vivienda puedes permitirte según tus ingresos, tus deudas, tus ahorros y el tipo de interés. Gratis y privada.',
		},
		'investment-return': {
			slug: 'calculadora-rentabilidad-inversion',
			title: 'Calculadora de rentabilidad: ROI y rentabilidad anual (TAC)',
			name: 'Rentabilidad de una inversión',
			description: 'Calcula la rentabilidad total (ROI) y la tasa anual compuesta (TAC) de cualquier inversión a partir de lo que pusiste, lo que vale hoy y el tiempo invertido.',
		},
		'refinance': {
			slug: 'calculadora-cambio-de-hipoteca',
			title: 'Calculadora de cambio de hipoteca: ¿compensa?',
			name: 'Cambiar de hipoteca',
			description: 'Compara tu hipoteca o préstamo con un tipo nuevo: ahorro mensual, cuándo recuperas los gastos y el ahorro total durante el préstamo.',
		},
		'withdrawal': {
			slug: 'calculadora-cuanto-dura-mi-dinero',
			title: 'Calculadora: ¿cuánto me durarán los ahorros?',
			name: 'Cuánto duran tus ahorros',
			description: 'Descubre cuánto duran tus ahorros con retiradas mensuales que suben con la inflación y cuánto puedes retirar cada mes durante 20 o 30 años.',
		},
		'budget': {
			slug: 'calculadora-regla-50-30-20',
			title: 'Calculadora de presupuesto 50/30/20',
			name: 'Presupuesto 50/30/20',
			description: 'Reparte tu sueldo neto entre necesidades, caprichos y ahorro con la regla 50/30/20 o con tus propios porcentajes, y mira cuánto suma tu ahorro.',
		},
		'net-worth': {
			slug: 'calculadora-patrimonio-neto',
			title: 'Calculadora de patrimonio neto',
			name: 'Patrimonio neto',
			description: 'Suma lo que tienes y lo que debes para ver tu patrimonio neto, tu ratio de endeudamiento y de qué se compone tu patrimonio.',
		},
		'debt-to-income': {
			slug: 'calculadora-tasa-de-endeudamiento',
			title: 'Calculadora de tasa de endeudamiento',
			name: 'Tasa de endeudamiento',
			description: 'Calcula qué parte de tus ingresos se va en cuotas, cuánto te falta para el límite del banco y cuánta cuota más podrías asumir.',
		},
		'pay-raise': {
			slug: 'calculadora-subida-de-sueldo',
			title: 'Calculadora de subida de sueldo: ¿cuánto ganas de verdad?',
			name: 'Subida de sueldo',
			description: 'Mira tu sueldo nuevo, cuánto ganas de más al mes y por hora, y si la subida supera a la inflación, con tu sueldo dentro de cinco años en dinero de hoy.',
		},
		'fire': {
			slug: 'calculadora-fire-jubilacion-anticipada',
			title: 'Calculadora FIRE: ¿cuándo puedo jubilarme antes?',
			name: 'FIRE / jubilación anticipada',
			description: 'Calcula tu número FIRE y cuántos años te faltan para la independencia financiera según tus ingresos, gastos, ahorros y la regla del 4 %. Gratis y privada.',
		},
		'debt-payoff': {
			slug: 'calculadora-pagar-deudas',
			title: 'Calculadora para pagar deudas: bola de nieve o avalancha',
			name: 'Plan para salir de deudas',
			description: 'Planifica cómo salir de las deudas de tarjetas y préstamos. Compara el método bola de nieve con el avalancha y descubre tu fecha sin deudas y los intereses que ahorras.',
		},
		'freelance-hourly-rate': {
			slug: 'calculadora-tarifa-por-hora-autonomo',
			title: 'Calculadora de tarifa por hora para autónomos',
			name: 'Tarifa por hora de autónomo',
			description: 'Calcula la tarifa mínima por hora y por día que debes cobrar como autónomo o freelance a partir del sueldo neto que buscas, impuestos, gastos, vacaciones y horas facturables.',
		},
		'loan-payment': {
			slug: 'calculadora-prestamos',
			title: 'Calculadora de cuota de préstamo',
			name: 'Cuota de préstamo',
			description: 'Calcula la cuota mensual, los intereses totales y el cuadro de amortización de cualquier préstamo a tipo fijo: personal, de estudios o para tu negocio. Gratis y privada.',
		},
		'car-loan': {
			slug: 'calculadora-prestamo-coche',
			title: 'Calculadora de préstamo para coche',
			name: 'Préstamo de coche',
			description: 'Estima la cuota mensual de tu coche con entrada, entrega de tu vehículo usado, impuestos y comisiones, y compara plazos de 24 a 84 meses.',
		},
		'savings-goal': {
			slug: 'calculadora-objetivo-ahorro',
			title: 'Calculadora de objetivo de ahorro',
			name: 'Objetivo de ahorro',
			description: '¿Cuánto necesitas ahorrar cada mes para alcanzar tu meta? Incluye tus ahorros actuales y los intereses, con un gráfico mes a mes.',
		},
		'salary-hourly': {
			slug: 'calculadora-sueldo-por-hora',
			title: 'Calculadora de sueldo anual a por hora',
			name: 'Sueldo ↔ por hora',
			description: 'Convierte tu sueldo entre por hora, por día, por semana, quincenal, mensual y anual. Ajusta las horas semanales y las semanas pagadas a tu trabajo.',
		},
		'profit-margin': {
			slug: 'calculadora-margen-de-beneficio',
			title: 'Calculadora de margen de beneficio y markup',
			name: 'Margen y markup',
			description: 'Calcula el margen de beneficio y el markup a partir del coste y el precio, o encuentra el precio para un margen objetivo. Incluye una tabla de conversión de margen a markup.',
		},
		'vat': {
			slug: 'calculadora-iva',
			title: 'Calculadora de IVA: añadir o quitar el IVA',
			name: 'IVA / GST',
			description: 'Añade o quita el IVA o GST a cualquier tipo, con los tipos generales de Reino Unido, países de la UE, Australia, Canadá, Japón, Singapur, India y más.',
		},
		'credit-card-payoff': {
			slug: 'calculadora-pagar-tarjeta-de-credito',
			title: 'Calculadora para pagar la tarjeta de crédito',
			name: 'Pagar tarjeta de crédito',
			description: 'Descubre cuánto tardas en saldar una tarjeta de crédito y cuántos intereses pagas, con una cuota fija o una fecha objetivo, frente al pago mínimo.',
		},
		'retirement': {
			slug: 'calculadora-jubilacion',
			title: 'Calculadora de ahorro para la jubilación',
			name: 'Ahorro para la jubilación',
			description: 'Proyecta tus ahorros para la jubilación y la renta anual que podrían darte, en dinero futuro y en dinero de hoy, con aportaciones, rentabilidad e inflación.',
		},
		'inflation': {
			slug: 'calculadora-inflacion',
			title: 'Calculadora de inflación: coste futuro y poder adquisitivo',
			name: 'Inflación',
			description: 'Descubre cuánto costarán en el futuro los precios de hoy y cómo la inflación reduce el poder adquisitivo del efectivo, además de tu rentabilidad real.',
		},
		'emergency-fund': {
			slug: 'calculadora-fondo-de-emergencia',
			title: 'Calculadora de fondo de emergencia',
			name: 'Fondo de emergencia',
			description: '¿De cuánto debería ser tu fondo de emergencia? Suma tus gastos mensuales esenciales, elige los meses de cobertura y mira cuánto tardas en reunirlo.',
		},
		'break-even': {
			slug: 'calculadora-punto-de-equilibrio',
			title: 'Calculadora de punto de equilibrio',
			name: 'Punto de equilibrio',
			description: 'Calcula las unidades y los ingresos que necesitas cada mes para cubrir costes fijos y variables, y cuántas ventas alcanzan tu objetivo de beneficio.',
		},
		'invoice-generator': {
			slug: 'generador-de-facturas',
			title: 'Generador de facturas gratis (PDF)',
			name: 'Generador de facturas',
			description: 'Crea una factura profesional en tu navegador y guárdala en PDF. Conceptos, impuestos y descuento, sin registro y sin subir nada.',
		},
	},
};

export default meta;
