import type { BreakEvenStrings } from '../i18n';

const fr: BreakEvenStrings = {
	fixed: 'Coûts fixes par mois',
	fixedHint: 'Loyer, salaires, logiciels, assurances : les coûts qui ne varient pas avec les ventes',
	price: 'Prix unitaire',
	priceHint: 'Par produit, client, séance ou heure',
	variable: 'Coût variable unitaire',
	variableHint: 'Matières, livraison, frais de paiement, commissions',
	target: 'Bénéfice mensuel visé',
	units: 'Unités au point mort / mois',
	revenue: 'Chiffre d’affaires au point mort / mois',
	contribution: 'Marge sur coût variable unitaire',
	unitsTarget: 'Unités pour votre bénéfice visé',
	summary: 'Chaque vente rapporte {contribution} ({margin} du prix) pour couvrir les coûts fixes. Il vous faut {units} unités ({revenue}) par mois pour atteindre le point mort, et {unitsTarget} unités ({revenueTarget}) pour dégager {target} de bénéfice.',
	impossible: 'Le prix ne couvre pas le coût variable : plus vous vendez, plus vous perdez. Augmentez le prix ou réduisez les coûts variables.',
	chartTitle: 'Chiffre d’affaires et coûts totaux',
	revenueLine: 'Chiffre d’affaires',
	costLine: 'Coûts totaux',
	unitsAxis: 'Unités',
	priceTitle: 'Point mort à d’autres prix',
	priceCol: 'Prix',
	unitsCol: 'Unités au point mort',
};

export default fr;
