import type { AffordStrings } from '../i18n';

const fr: AffordStrings = {
	income: 'Revenus du foyer par an',
	incomeHint: 'En France, les banques regardent les revenus nets avant impôt',
	debts: 'Autres mensualités de crédit',
	debtsHint: 'Crédit auto, prêt personnel, crédit renouvelable',
	down: 'Apport personnel',
	rate: 'Taux du prêt immobilier',
	years: 'Durée du prêt',
	costs: 'Taxe foncière, assurances et charges',
	costsHint: '% du prix du bien par an',
	housingLimit: 'Plafond pour le logement',
	housingLimitHint: '% des revenus mensuels pour le prêt, la taxe et les assurances',
	debtLimit: 'Taux d’endettement maximal',
	debtLimitHint: '% des revenus mensuels pour le logement et les autres crédits',
	price: 'Prix du bien finançable',
	loan: 'Montant du prêt',
	payment: 'Coût mensuel du logement',
	dti: 'Taux d’endettement',
	summaryHousing: 'Vous pouvez viser un bien d’environ {price}. La limite est ici le coût du logement, soit {limit} de vos revenus : {payment} par mois.',
	summaryDebt: 'Vous pouvez viser un bien d’environ {price}. Vos autres crédits fixent la limite : l’ensemble des mensualités ne doit pas dépasser {limit} de vos revenus, ce qui laisse {payment} par mois pour le logement.',
	overLimit: 'Vos autres mensualités atteignent déjà le plafond : avec ces paramètres, une banque n’accorderait pas de prêt. Rembourser des crédits ou augmenter l’apport aide le plus.',
	breakdownTitle: 'Votre budget mensuel',
	loanPayment: 'Mensualité du prêt (capital et intérêts)',
	monthlyCosts: 'Taxe foncière, assurances et charges',
	left: 'Revenus restants après ces paiements',
	ratesTitle: 'Si les taux changent',
};

export default fr;
