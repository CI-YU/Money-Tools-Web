import type { DtiStrings } from '../i18n';

const es: DtiStrings = {
	income: "Ingresos mensuales",
	incomeHint: "Los bancos españoles suelen usar los ingresos netos del hogar",
	housing: "Alquiler o cuota de la hipoteca",
	housingHint: "Incluye comunidad e IBI prorrateado",
	car: "Préstamo del coche",
	student: "Préstamo de estudios",
	cards: "Tarjetas de crédito",
	cardsHint: "La cuota mensual, no el saldo",
	other: "Otros préstamos",
	otherHint: "Préstamos personales, pensiones de alimentos",
	limit: "Límite del banco",
	limitHint: "Como referencia, entre el 30 % y el 35 % de los ingresos netos",
	dti: "Tasa de endeudamiento",
	housingRatio: "Peso de la vivienda",
	total: "Cuotas mensuales",
	room: "Margen hasta el límite",
	good: "Muy por debajo del límite del {limit}. Podrías asumir hasta {room} más al mes, aunque eso no significa que debas.",
	ok: "Por debajo del límite del {limit}, con {room} de margen al mes. Normalmente es suficiente para el banco.",
	high: "Cerca del límite del {limit}: solo {room} de margen al mes. Cancelar antes un préstamo pequeño mejora tus opciones.",
	over: "Por encima del límite del {limit} en {room} al mes. Reduce deudas, añade los ingresos de otra persona o pide menos.",
};

export default es;
