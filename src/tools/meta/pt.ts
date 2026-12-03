import type { LocaleMeta } from '../registry';

const meta: LocaleMeta = {
	categories: {
		'personal-finance': 'financas-pessoais',
		freelance: 'freelancer',
		tax: 'impostos',
	},
	tools: {
		'compound-interest': {
			slug: 'calculadora-juros-compostos',
			title: 'Calculadora de juros compostos',
			name: 'Juros compostos',
			description: 'Calculadora de juros compostos gratuita com aportes mensais, frequência de capitalização e inflação. Veja seu saldo ano a ano — roda de forma privada no seu navegador.',
		},
		'mortgage-overpayment': {
			slug: 'calculadora-amortizacao-financiamento-imobiliario',
			title: 'Calculadora de amortização extra do financiamento imobiliário',
			name: 'Amortização do financiamento',
			description: 'Veja quanto de juros e de tempo você economiza ao amortizar seu financiamento imobiliário todo mês, todo ano ou com um valor único. Gratuita, privada e funciona com qualquer moeda.',
		},
		'rent-vs-buy': {
			slug: 'calculadora-alugar-ou-comprar-imovel',
			title: 'Calculadora: alugar ou comprar imóvel?',
			name: 'Alugar ou comprar',
			description: 'Vale mais a pena alugar ou comprar um imóvel? Compare o patrimônio ao longo do tempo com financiamento, impostos, manutenção, custos de compra e venda e rendimento dos investimentos.',
		},
		'mortgage-affordability': {
			slug: 'calculadora-quanto-posso-financiar-imovel',
			title: 'Calculadora: quanto posso financiar de imóvel?',
			name: 'Quanto posso financiar',
			description: 'Descubra quanto de imóvel você pode financiar com sua renda, dívidas, entrada e taxa de juros, usando o limite de 30% da renda ou o seu. Grátis e privado.',
		},
		'investment-return': {
			slug: 'calculadora-rentabilidade-investimento',
			title: 'Calculadora de rentabilidade: ROI e retorno anual (CAGR)',
			name: 'Rentabilidade do investimento',
			description: 'Calcule o retorno total (ROI) e a taxa de crescimento anual composta (CAGR) de qualquer investimento a partir do valor aplicado, do valor atual e do prazo.',
		},
		'refinance': {
			slug: 'calculadora-portabilidade-financiamento',
			title: 'Calculadora de portabilidade: vale a pena trocar o financiamento?',
			name: 'Portabilidade de crédito',
			description: 'Compare seu financiamento com uma nova taxa: economia mensal, em quanto tempo os custos se pagam e a economia total no prazo do contrato.',
		},
		'withdrawal': {
			slug: 'calculadora-quanto-tempo-dura-meu-dinheiro',
			title: 'Calculadora: quanto tempo meu dinheiro vai durar?',
			name: 'Quanto tempo o dinheiro dura',
			description: 'Veja quanto tempo seu patrimônio dura com retiradas mensais corrigidas pela inflação e quanto dá para retirar por mês durante 20 ou 30 anos.',
		},
		'budget': {
			slug: 'calculadora-orcamento-50-30-20',
			title: 'Calculadora de orçamento 50/30/20',
			name: 'Orçamento 50/30/20',
			description: 'Divida sua renda líquida entre necessidades, desejos e poupança com a regra 50/30/20 ou seus próprios percentuais, e veja quanto a poupança rende.',
		},
		'net-worth': {
			slug: 'calculadora-patrimonio-liquido',
			title: 'Calculadora de patrimônio líquido',
			name: 'Patrimônio líquido',
			description: 'Some o que você tem e o que você deve para ver seu patrimônio líquido, a relação dívidas/bens e do que seu patrimônio é feito.',
		},
		'debt-to-income': {
			slug: 'calculadora-comprometimento-de-renda',
			title: 'Calculadora de comprometimento de renda',
			name: 'Comprometimento de renda',
			description: 'Calcule quanto da sua renda vai para parcelas, a folga até o limite do banco e quanto de parcela ainda cabe no orçamento.',
		},
		'pay-raise': {
			slug: 'calculadora-aumento-salarial',
			title: 'Calculadora de aumento salarial: quanto vale de verdade?',
			name: 'Aumento salarial',
			description: 'Veja seu novo salário, quanto ganha a mais por mês e por hora e se o aumento supera a inflação, com seu salário daqui a cinco anos em dinheiro de hoje.',
		},
		'fire': {
			slug: 'calculadora-independencia-financeira-fire',
			title: 'Calculadora FIRE: quando posso me aposentar cedo?',
			name: 'FIRE / aposentadoria antecipada',
			description: 'Descubra seu número FIRE e quantos anos faltam para a independência financeira com base em renda, gastos, poupança e na regra dos 4%. Gratuita e privada.',
		},
		'debt-payoff': {
			slug: 'calculadora-quitar-dividas',
			title: 'Calculadora para quitar dívidas: bola de neve ou avalanche',
			name: 'Plano para quitar dívidas',
			description: 'Planeje como sair das dívidas de cartão de crédito e empréstimos. Compare os métodos bola de neve e avalanche, veja a data em que ficará livre das dívidas e quanto economiza em juros.',
		},
		'freelance-hourly-rate': {
			slug: 'calculadora-valor-hora-freelancer',
			title: 'Calculadora de valor da hora para freelancer',
			name: 'Valor da hora freelancer',
			description: 'Calcule o valor mínimo da hora e da diária para cobrar como freelancer ou prestador de serviços, a partir da renda líquida desejada, impostos, despesas, folgas e horas faturáveis.',
		},
		'loan-payment': {
			slug: 'calculadora-emprestimo',
			title: 'Calculadora de parcelas de empréstimo',
			name: 'Parcela do empréstimo',
			description: 'Calcule a parcela mensal, os juros totais e a tabela de amortização de qualquer empréstimo com taxa fixa — pessoal, estudantil ou empresarial. Gratuita e privada.',
		},
		'car-loan': {
			slug: 'calculadora-financiamento-veiculo',
			title: 'Calculadora de financiamento de veículo',
			name: 'Financiamento de veículo',
			description: 'Estime a parcela mensal do carro com entrada, usado na troca, impostos e taxas, e compare prazos de 24 a 84 meses lado a lado.',
		},
		'savings-goal': {
			slug: 'calculadora-meta-de-poupanca',
			title: 'Calculadora de meta de poupança',
			name: 'Meta de poupança',
			description: 'Quanto você precisa guardar por mês para atingir sua meta? Inclui o que já tem guardado e os juros, com um gráfico mês a mês.',
		},
		'salary-hourly': {
			slug: 'calculadora-salario-por-hora',
			title: 'Calculadora de salário por hora',
			name: 'Salário ↔ hora',
			description: 'Converta a remuneração entre hora, dia, semana, quinzena, mês e ano. Ajuste as horas por semana e as semanas pagas de acordo com o seu trabalho.',
		},
		'profit-margin': {
			slug: 'calculadora-margem-de-lucro',
			title: 'Calculadora de margem de lucro e markup',
			name: 'Margem e markup',
			description: 'Calcule a margem de lucro e o markup a partir do custo e do preço, ou encontre o preço para uma margem desejada. Inclui uma tabela de conversão de margem para markup.',
		},
		'vat': {
			slug: 'calculadora-iva',
			title: 'Calculadora de IVA: adicionar ou retirar o imposto',
			name: 'IVA / imposto sobre vendas',
			description: 'Adicione ou retire IVA ou GST a qualquer taxa, com as taxas normais de Portugal e dos outros países da UE, Reino Unido, Austrália, Canadá, Japão, Singapura, Índia e outros.',
		},
		'credit-card-payoff': {
			slug: 'calculadora-quitar-cartao-de-credito',
			title: 'Calculadora para quitar o cartão de crédito',
			name: 'Quitar cartão de crédito',
			description: 'Veja quanto tempo leva para quitar um cartão de crédito e quanto paga de juros, com pagamento fixo ou data-alvo, comparado ao pagamento mínimo.',
		},
		'retirement': {
			slug: 'calculadora-aposentadoria',
			title: 'Calculadora de poupança para aposentadoria',
			name: 'Poupança para aposentadoria',
			description: 'Projete sua poupança para a aposentadoria e a renda anual que ela pode gerar, em valores futuros e em valores de hoje, com aportes, rendimento e inflação.',
		},
		'inflation': {
			slug: 'calculadora-inflacao',
			title: 'Calculadora de inflação: custo futuro e poder de compra',
			name: 'Inflação',
			description: 'Veja quanto os preços de hoje vão custar no futuro e como a inflação corrói o poder de compra do dinheiro, além do seu rendimento real descontada a inflação.',
		},
		'emergency-fund': {
			slug: 'calculadora-reserva-de-emergencia',
			title: 'Calculadora de reserva de emergência',
			name: 'Reserva de emergência',
			description: 'Qual deve ser o tamanho da sua reserva de emergência? Some os custos mensais essenciais, escolha quantos meses quer cobrir e veja quanto tempo leva para formá-la.',
		},
		'break-even': {
			slug: 'calculadora-ponto-de-equilibrio',
			title: 'Calculadora de ponto de equilíbrio',
			name: 'Ponto de equilíbrio',
			description: 'Descubra quantas unidades e quanto de faturamento você precisa por mês para cobrir os custos fixos e variáveis, e quantas vendas atingem sua meta de lucro.',
		},
		'invoice-generator': {
			slug: 'gerador-de-fatura',
			title: 'Gerador de fatura gratuito (PDF)',
			name: 'Gerador de fatura',
			description: 'Crie uma fatura profissional no seu navegador e salve em PDF. Itens, impostos e desconto — sem cadastro, nada é enviado.',
		},
	},
};

export default meta;
