import type { CardStrings } from '../i18n';

const pt: CardStrings = {
	balance: 'Saldo do cartão',
	apr: 'Juros ao ano',
	mode: 'Eu quero',
	modePayment: 'Pagar um valor fixo por mês',
	modeMonths: 'Quitar até uma data-alvo',
	payment: 'Pagamento mensal',
	months: 'Quitar em',
	monthsUnit: 'meses',
	minPct: 'Mínimo do cartão: juros +',
	minPctHint: 'Percentual do saldo (1% é comum nos EUA)',
	minFloor: 'Valor mínimo do pagamento',
	time: 'Livre da dívida em',
	interest: 'Total de juros',
	total: 'Total pago',
	needed: 'Pagamento necessário',
	never: 'Nunca — o pagamento não cobre os juros',
	vsMin: 'Pagando só o mínimo do cartão (começando em {first}) levaria {time} e custaria {interest} em juros — {saved} a mais que o seu plano.',
	vsMinBetter: 'Pagando só o mínimo do cartão levaria {time} e custaria {interest} em juros.',
	tip: 'Dica: continue pagando o primeiro mínimo ({first}) todo mês em vez de deixá-lo diminuir, e você ficaria livre da dívida em {time} com {interest} de juros.',
	chartTitle: 'Saldo ao longo do tempo',
	yourPlan: 'Seu plano',
	minimums: 'Pagamentos mínimos',
	optionsTitle: 'Outros pagamentos mensais',
	paymentCol: 'Pagamento mensal',
	timeCol: 'Tempo para quitar',
	interestCol: 'Juros',
};

export default pt;
