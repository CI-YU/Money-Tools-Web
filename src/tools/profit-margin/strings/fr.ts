import type { MarginStrings } from '../i18n';

const fr: MarginStrings = {
	mode: 'Je connais le coût et…',
	modePrice: 'le prix de vente',
	modeMargin: 'la marge souhaitée',
	modeMarkup: 'la majoration souhaitée',
	cost: 'Coût',
	costHint: 'Ce que le produit ou le service vous coûte',
	price: 'Prix de vente',
	margin: 'Marge visée',
	markup: 'Majoration visée',
	profit: 'Bénéfice',
	marginOut: 'Marge',
	markupOut: 'Majoration',
	priceOut: 'Prix de vente',
	invalidMargin: 'Une marge doit être inférieure à 100 % : le prix ne peut pas être entièrement du bénéfice.',
	summary: 'Vendre à {price} avec un coût de {cost} laisse {profit} de bénéfice : une marge de {margin}, soit une majoration de {markup}.',
	loss: 'Ce prix est inférieur au coût : vous perdez {loss} sur chaque vente.',
	tableTitle: 'Conversion marge ↔ majoration',
	marginCol: 'Marge',
	markupCol: 'Majoration',
	priceCol: 'Prix pour votre coût',
};

export default fr;
