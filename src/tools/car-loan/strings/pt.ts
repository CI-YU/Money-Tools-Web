import type { CarStrings } from '../i18n';

const pt: CarStrings = {
	price: 'Preço do carro',
	down: 'Entrada',
	tradeIn: 'Valor do usado na troca',
	tradeInOwed: 'Saldo ainda devido do usado',
	tradeInOwedHint: 'Qualquer valor devido acima do valor do carro é somado ao novo financiamento',
	taxRate: 'Imposto sobre a venda',
	taxHint: 'Aplicado sobre o preço menos o usado. Use 0 se o imposto já está incluído no preço (como no Brasil).',
	fees: 'Taxas incluídas no financiamento',
	feesHint: 'Registro, documentação, taxas da concessionária',
	rate: 'Taxa de juros (anual)',
	months: 'Prazo do financiamento',
	monthsUnit: 'meses',
	payment: 'Parcela mensal',
	financed: 'Valor financiado',
	totalInterest: 'Total de juros',
	totalCost: 'Custo total do carro',
	summary: 'Você financia {financed} (incluindo {tax} de impostos e {fees} de taxas). Em {term} você paga {interest} de juros, então o carro custa {total} no total.',
	negative: 'Atenção: {amount} de saldo negativo do seu usado está sendo incluído neste financiamento.',
	termsTitle: 'Compare os prazos',
	termCol: 'Prazo',
};

export default pt;
