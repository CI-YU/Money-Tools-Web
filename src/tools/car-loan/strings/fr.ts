import type { CarStrings } from '../i18n';

const fr: CarStrings = {
	price: 'Prix du véhicule',
	down: 'Apport',
	tradeIn: 'Valeur de reprise',
	tradeInOwed: 'Reste dû sur le véhicule repris',
	tradeInOwedHint: 'Tout solde négatif est ajouté au nouveau prêt',
	taxRate: 'Taxe sur la vente',
	taxHint: 'Appliquée au prix moins la reprise. Mettez 0 si la taxe (TVA) est déjà incluse dans le prix.',
	fees: 'Frais ajoutés au prêt',
	feesHint: 'Carte grise, frais de dossier, frais du concessionnaire',
	rate: 'Taux d’intérêt (TAEG)',
	months: 'Durée du prêt',
	monthsUnit: 'mois',
	payment: 'Mensualité',
	financed: 'Montant financé',
	totalInterest: 'Total des intérêts',
	totalCost: 'Coût total du véhicule',
	summary: 'Vous financez {financed} (dont {tax} de taxe et {fees} de frais). Sur {term}, vous payez {interest} d’intérêts : le véhicule vous coûte donc {total} au total.',
	negative: 'Attention : {amount} de solde négatif sur votre véhicule repris sont intégrés à ce prêt.',
	termsTitle: 'Comparer les durées de prêt',
	termCol: 'Durée',
};

export default fr;
