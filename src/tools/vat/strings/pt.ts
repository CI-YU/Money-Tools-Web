import type { VatStrings } from '../i18n';

const pt: VatStrings = {
	amount: 'Valor',
	mode: 'Eu quero',
	add: 'Adicionar IVA (preço sem imposto)',
	remove: 'Retirar IVA (preço com IVA incluído)',
	country: 'País / taxa',
	custom: 'Taxa personalizada',
	rate: 'Taxa de IVA / GST',
	net: 'Valor sem IVA',
	tax: 'Valor do IVA',
	gross: 'Valor com IVA',
	formulaAdd: 'Com IVA = {net} × (1 + {rate}) = {gross}',
	formulaRemove: 'Sem IVA = {gross} ÷ (1 + {rate}) = {net}',
	othersTitle: 'O mesmo valor com as taxas normais de outros países',
	countryCol: 'País',
	rateCol: 'Taxa',
	ratesNote: 'Taxas normais em 2026. Muitos países também têm taxas reduzidas para alimentos, livros, transporte e outros — confirme com a autoridade fiscal.',
};

export default pt;
