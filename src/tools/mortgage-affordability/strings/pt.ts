import type { AffordStrings } from '../i18n';

const pt: AffordStrings = {
	income: 'Renda familiar por ano',
	incomeHint: 'Some a renda bruta de todos que vão compor a renda',
	debts: 'Outras parcelas de dívidas por mês',
	debtsHint: 'Financiamento do carro, empréstimos, cartão',
	down: 'Entrada',
	rate: 'Taxa de juros do financiamento',
	years: 'Prazo do financiamento',
	costs: 'IPTU, seguros e taxas',
	costsHint: '% do preço do imóvel por ano',
	housingLimit: 'Limite para moradia',
	housingLimitHint: '% da renda mensal para parcela, IPTU e seguros',
	debtLimit: 'Limite de comprometimento total',
	debtLimitHint: '% da renda mensal para moradia mais outras dívidas',
	price: 'Valor de imóvel possível',
	loan: 'Valor financiado',
	payment: 'Custo mensal da moradia',
	dti: 'Comprometimento da renda',
	summaryHousing: 'Você pode comprar um imóvel de cerca de {price}. O limite aqui é o custo da moradia, {limit} da sua renda: {payment} por mês.',
	summaryDebt: 'Você pode comprar um imóvel de cerca de {price}. O limite são suas outras dívidas: o total das parcelas não deve passar de {limit} da sua renda, o que deixa {payment} por mês para a moradia.',
	overLimit: 'Suas outras parcelas já usam todo o limite, então com estes dados o banco não aprovaria o financiamento. O que mais ajuda é quitar dívidas ou dar uma entrada maior.',
	breakdownTitle: 'Seu orçamento mensal',
	loanPayment: 'Parcela do financiamento (amortização e juros)',
	monthlyCosts: 'IPTU, seguros e taxas',
	left: 'Renda que sobra depois desses pagamentos',
	ratesTitle: 'Se a taxa mudar',
};

export default pt;
