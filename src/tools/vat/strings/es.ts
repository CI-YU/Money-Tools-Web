import type { VatStrings } from '../i18n';

const es: VatStrings = {
	amount: 'Importe',
	mode: 'Quiero',
	add: 'Añadir IVA (el precio es neto)',
	remove: 'Quitar IVA (el precio incluye IVA)',
	country: 'País / tipo',
	custom: 'Tipo personalizado',
	rate: 'Tipo de IVA / GST',
	net: 'Neto (sin IVA)',
	tax: 'Importe del IVA',
	gross: 'Bruto (con IVA)',
	formulaAdd: 'Bruto = {net} × (1 + {rate}) = {gross}',
	formulaRemove: 'Neto = {gross} ÷ (1 + {rate}) = {net}',
	othersTitle: 'El mismo importe con los tipos generales de otros países',
	countryCol: 'País',
	rateCol: 'Tipo',
	ratesNote: 'Tipos generales vigentes en 2026. Muchos países tienen también tipos reducidos para alimentos, libros, transporte y más: consulta a tu administración tributaria.',
};

export default es;
