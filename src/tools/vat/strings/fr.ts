import type { VatStrings } from '../i18n';

const fr: VatStrings = {
	amount: 'Montant',
	mode: 'Je veux',
	add: 'Ajouter la TVA (prix HT)',
	remove: 'Retirer la TVA (prix TTC)',
	country: 'Pays / taux',
	custom: 'Taux personnalisé',
	rate: 'Taux de TVA / GST',
	net: 'Montant HT',
	tax: 'Montant de la TVA',
	gross: 'Montant TTC',
	formulaAdd: 'TTC = {net} × (1 + {rate}) = {gross}',
	formulaRemove: 'HT = {gross} ÷ (1 + {rate}) = {net}',
	othersTitle: 'Le même montant aux taux normaux d’autres pays',
	countryCol: 'Pays',
	rateCol: 'Taux',
	ratesNote: 'Taux normaux en vigueur en 2026. De nombreux pays appliquent aussi des taux réduits pour l’alimentation, les livres, les transports, etc. : renseignez-vous auprès de votre administration fiscale.',
};

export default fr;
