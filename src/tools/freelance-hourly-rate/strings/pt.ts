import type { RateStrings } from '../i18n';

const pt: RateStrings = {
	takeHome: 'Renda líquida desejada por ano',
	takeHomeHint: 'Depois do imposto de renda — o que um salário equivalente deixaria para você',
	expenses: 'Despesas do negócio por ano',
	expensesHint: 'Software, equipamentos, seguros, contador, plano de saúde, previdência…',
	taxRate: 'Alíquota de imposto sobre o lucro',
	taxHint: 'Imposto de renda + contribuições sociais / INSS',
	hoursPerWeek: 'Horas trabalhadas por semana',
	weeksOff: 'Semanas de folga por ano',
	weeksOffHint: 'Férias, feriados e dias de doença',
	billablePct: 'Parte faturável do seu tempo',
	billableHint: 'O resto é administração, vendas, faturamento e estudo',
	buffer: 'Margem de segurança',
	bufferHint: 'Para meses fracos e clientes que atrasam',
	hourly: 'Valor mínimo da hora',
	daily: 'Diária (8 horas)',
	monthly: 'Faturamento necessário por mês',
	hours: 'Horas faturáveis por ano',
	summary: 'Para ter uma renda líquida de {takeHome}, você precisa faturar {revenue} por ano com {hours} horas faturáveis ao longo de {weeks} semanas de trabalho.',
	impossible: 'Com 0 horas faturáveis nenhum valor funciona — aumente as horas, a parte faturável ou as semanas de trabalho.',
	splitTitle: 'Para onde vai o faturamento de cada ano',
	partTakeHome: 'Renda líquida',
	partTax: 'Impostos',
	partExpenses: 'Despesas do negócio',
	partBuffer: 'Margem de segurança',
	billableTitle: 'Seu valor com diferentes partes faturáveis',
	billableCol: 'Parte faturável',
	hoursCol: 'Horas faturáveis / ano',
	rateCol: 'Valor da hora',
};

export default pt;
