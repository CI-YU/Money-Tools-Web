import type { BreakEvenStrings } from '../i18n';

const pt: BreakEvenStrings = {
	fixed: 'Custos fixos por mês',
	fixedHint: 'Aluguel, salários, software, seguros — custos que não mudam com as vendas',
	price: 'Preço por unidade',
	priceHint: 'Por produto, cliente, sessão ou hora',
	variable: 'Custo variável por unidade',
	variableHint: 'Materiais, frete, taxas de pagamento, comissões',
	target: 'Meta de lucro mensal',
	units: 'Unidades no ponto de equilíbrio / mês',
	revenue: 'Faturamento no ponto de equilíbrio / mês',
	contribution: 'Margem de contribuição por unidade',
	unitsTarget: 'Unidades para a meta de lucro',
	summary: 'Cada venda contribui com {contribution} ({margin} do preço) para os custos fixos. Você precisa de {units} unidades ({revenue}) por mês para empatar, e {unitsTarget} unidades ({revenueTarget}) para ter {target} de lucro.',
	impossible: 'O preço não cobre o custo variável, então mais vendas significam prejuízos maiores. Aumente o preço ou reduza os custos variáveis.',
	chartTitle: 'Faturamento vs custos totais',
	revenueLine: 'Faturamento',
	costLine: 'Custos totais',
	unitsAxis: 'Unidades',
	priceTitle: 'Ponto de equilíbrio com outros preços',
	priceCol: 'Preço',
	unitsCol: 'Unidades no ponto de equilíbrio',
};

export default pt;
