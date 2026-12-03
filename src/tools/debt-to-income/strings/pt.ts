import type { DtiStrings } from '../i18n';

const pt: DtiStrings = {
	income: "Renda mensal bruta",
	incomeHint: "Some a renda de todos que vão compor a renda",
	housing: "Aluguel ou parcela do financiamento",
	housingHint: "Inclua condomínio e IPTU",
	car: "Financiamento do carro",
	student: "Financiamento estudantil",
	cards: "Cartões de crédito",
	cardsHint: "A parcela mensal, não o saldo",
	other: "Outros empréstimos",
	otherHint: "Consignado, pessoal, pensão",
	limit: "Limite do banco",
	limitHint: "Na Caixa, a parcela do financiamento não pode passar de 30% da renda bruta",
	dti: "Comprometimento da renda",
	housingRatio: "Peso da moradia",
	total: "Parcelas mensais",
	room: "Folga até o limite",
	good: "Bem abaixo do limite de {limit}. Ainda caberiam até {room} por mês em parcelas, o que não quer dizer que você deva usar.",
	ok: "Abaixo do limite de {limit}, com {room} de folga por mês. Em geral é suficiente para o banco.",
	high: "Perto do limite de {limit}: só {room} de folga por mês. Quitar antes um empréstimo pequeno melhora suas chances.",
	over: "Acima do limite de {limit} em {room} por mês. Quite dívidas, some a renda de outra pessoa ou peça um valor menor.",
};

export default pt;
