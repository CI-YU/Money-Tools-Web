import type { LocaleMeta } from '../registry';

/** Titres, descriptions et slugs d’URL en français. */
const meta: LocaleMeta = {
	categories: {
		'personal-finance': 'finances-personnelles',
		freelance: 'freelance',
		tax: 'fiscalite',
	},
	tools: {
		'compound-interest': {
			slug: 'calculateur-interets-composes',
			title: 'Calculateur d’intérêts composés',
			name: 'Intérêts composés',
			description: 'Calculateur d’intérêts composés gratuit avec versements mensuels, fréquence de capitalisation et inflation. Suivez votre capital année par année, en toute confidentialité dans votre navigateur.',
		},
		'mortgage-overpayment': {
			slug: 'simulateur-remboursement-anticipe-pret-immobilier',
			title: 'Simulateur de remboursement anticipé de prêt immobilier',
			name: 'Remboursement anticipé',
			description: 'Découvrez combien d’intérêts et de temps vous économisez en remboursant votre prêt immobilier par anticipation, chaque mois, chaque année ou en une fois. Gratuit, confidentiel, toutes devises.',
		},
		'rent-vs-buy': {
			slug: 'simulateur-louer-ou-acheter',
			title: 'Simulateur louer ou acheter',
			name: 'Louer ou acheter',
			description: 'Vaut-il mieux louer ou acheter son logement ? Comparez l’évolution de votre patrimoine avec le crédit, les impôts, l’entretien, les frais d’achat et de revente, et le rendement de vos placements.',
		},
		'mortgage-affordability': {
			slug: 'simulateur-capacite-emprunt-immobilier',
			title: 'Simulateur de capacité d’emprunt immobilier',
			name: 'Capacité d’emprunt',
			description: 'Estimez le prix du bien que vous pouvez financer selon vos revenus, vos crédits, votre apport et le taux, avec la règle des 35 %. Gratuit et confidentiel.',
		},
		'investment-return': {
			slug: 'calculateur-rendement-investissement',
			title: 'Calculateur de rendement : ROI et rendement annuel (TCAC)',
			name: 'Rendement d’un placement',
			description: 'Calculez le rendement total (ROI) et le taux de croissance annuel composé (TCAC) d’un placement à partir du montant investi, de sa valeur et de la durée.',
		},
		'refinance': {
			slug: 'simulateur-rachat-de-credit',
			title: 'Simulateur de rachat de crédit immobilier : est-ce rentable ?',
			name: 'Rachat de crédit',
			description: 'Comparez votre prêt avec un nouveau taux : économie mensuelle, délai pour amortir les frais et économie totale sur la durée du prêt.',
		},
		'withdrawal': {
			slug: 'simulateur-combien-de-temps-dure-mon-epargne',
			title: 'Combien de temps va durer mon épargne ? Simulateur de retraits',
			name: 'Durée de l’épargne',
			description: 'Voyez combien de temps dure votre épargne avec des retraits mensuels indexés sur l’inflation, et combien retirer chaque mois sur 20 ou 30 ans.',
		},
		'budget': {
			slug: 'calculateur-budget-50-30-20',
			title: 'Calculateur de budget 50/30/20',
			name: 'Budget 50/30/20',
			description: 'Répartissez votre revenu net entre besoins, envies et épargne avec la règle 50/30/20 ou vos propres pourcentages, et voyez ce que représente votre épargne.',
		},
		'net-worth': {
			slug: 'calculateur-patrimoine-net',
			title: 'Calculateur de patrimoine net',
			name: 'Patrimoine net',
			description: 'Additionnez ce que vous possédez et ce que vous devez pour connaître votre patrimoine net, votre ratio dettes/actifs et sa composition.',
		},
		'debt-to-income': {
			slug: 'calculateur-taux-endettement',
			title: 'Calculateur de taux d’endettement',
			name: 'Taux d’endettement',
			description: 'Calculez votre taux d’endettement et la part du logement, voyez votre marge sous le plafond de 35 % et la mensualité que vous pouvez encore ajouter.',
		},
		'pay-raise': {
			slug: 'calculateur-augmentation-de-salaire',
			title: 'Calculateur d’augmentation de salaire : que vaut-elle vraiment ?',
			name: 'Augmentation de salaire',
			description: 'Voyez votre nouveau salaire, le gain par mois et par heure, et si l’augmentation bat l’inflation, avec votre salaire dans cinq ans en euros d’aujourd’hui.',
		},
		'fire': {
			slug: 'calculateur-fire-retraite-anticipee',
			title: 'Calculateur FIRE : quand pourrai-je prendre une retraite anticipée ?',
			name: 'FIRE / retraite anticipée',
			description: 'Calculez votre nombre FIRE et le nombre d’années avant l’indépendance financière selon vos revenus, vos dépenses, votre épargne et la règle des 4 %. Gratuit et confidentiel.',
		},
		'debt-payoff': {
			slug: 'calculateur-remboursement-dettes',
			title: 'Calculateur de remboursement de dettes : boule de neige ou avalanche',
			name: 'Plan de remboursement de dettes',
			description: 'Planifiez la fin de vos dettes de carte de crédit et de crédits. Comparez les méthodes boule de neige et avalanche, voyez votre date de libération et les intérêts économisés.',
		},
		'freelance-hourly-rate': {
			slug: 'calculateur-taux-horaire-freelance',
			title: 'Calculateur de taux horaire freelance',
			name: 'Taux horaire freelance',
			description: 'Calculez le taux horaire et le TJM minimum à facturer en freelance, à partir de votre revenu net visé, des impôts, des frais, des congés et des heures facturables.',
		},
		'loan-payment': {
			slug: 'calculateur-mensualite-pret',
			title: 'Calculateur de mensualités de prêt',
			name: 'Mensualité de prêt',
			description: 'Calculez la mensualité, le coût total des intérêts et le tableau d’amortissement de tout prêt à taux fixe : personnel, étudiant ou professionnel. Gratuit et confidentiel.',
		},
		'car-loan': {
			slug: 'simulateur-credit-auto',
			title: 'Simulateur de crédit auto',
			name: 'Crédit auto',
			description: 'Estimez votre mensualité de crédit auto avec apport, reprise, taxes et frais, et comparez des durées de 24 à 84 mois côte à côte.',
		},
		'savings-goal': {
			slug: 'calculateur-objectif-epargne',
			title: 'Calculateur d’objectif d’épargne',
			name: 'Objectif d’épargne',
			description: 'Combien devez-vous épargner chaque mois pour atteindre votre objectif ? Tient compte de votre épargne actuelle et des intérêts, avec un graphique mois par mois.',
		},
		'salary-hourly': {
			slug: 'convertisseur-salaire-taux-horaire',
			title: 'Convertisseur salaire annuel ↔ taux horaire',
			name: 'Salaire ↔ taux horaire',
			description: 'Convertissez une rémunération entre horaire, journalière, hebdomadaire, toutes les deux semaines, mensuelle et annuelle. Ajustez les heures par semaine et les semaines payées.',
		},
		'profit-margin': {
			slug: 'calculateur-taux-de-marge',
			title: 'Calculateur de marge : taux de marque et taux de marge',
			name: 'Marge et majoration',
			description: 'Calculez le taux de marque (marge) et le taux de marge (majoration) à partir du coût et du prix, ou trouvez le prix pour une marge cible. Avec un tableau de conversion marge / majoration.',
		},
		'vat': {
			slug: 'calculateur-tva',
			title: 'Calculateur de TVA : HT ↔ TTC',
			name: 'TVA / GST',
			description: 'Ajoutez ou retirez la TVA ou la GST à n’importe quel taux, avec les taux normaux du Royaume-Uni, des pays de l’UE, de l’Australie, du Canada, du Japon, de Singapour, de l’Inde et d’autres.',
		},
		'credit-card-payoff': {
			slug: 'calculateur-remboursement-carte-credit',
			title: 'Calculateur de remboursement de carte de crédit',
			name: 'Remboursement de carte de crédit',
			description: 'Découvrez combien de temps il faut pour rembourser une carte de crédit et les intérêts payés, avec un paiement fixe ou une date cible, comparé aux paiements minimums.',
		},
		'retirement': {
			slug: 'simulateur-epargne-retraite',
			title: 'Simulateur d’épargne retraite',
			name: 'Épargne retraite',
			description: 'Projetez votre épargne retraite et le revenu annuel qu’elle pourrait vous verser, en euros futurs et en euros d’aujourd’hui, avec versements, rendement et inflation.',
		},
		'inflation': {
			slug: 'calculateur-inflation',
			title: 'Calculateur d’inflation : coût futur et pouvoir d’achat',
			name: 'Inflation',
			description: 'Voyez combien coûteront demain les prix d’aujourd’hui et comment l’inflation ronge le pouvoir d’achat de votre épargne, ainsi que votre rendement réel après inflation.',
		},
		'emergency-fund': {
			slug: 'calculateur-epargne-de-precaution',
			title: 'Calculateur d’épargne de précaution',
			name: 'Épargne de précaution',
			description: 'Quel montant prévoir pour votre épargne de précaution ? Additionnez vos dépenses mensuelles essentielles, choisissez le nombre de mois de couverture et voyez le temps nécessaire pour la constituer.',
		},
		'break-even': {
			slug: 'calculateur-seuil-de-rentabilite',
			title: 'Calculateur de seuil de rentabilité',
			name: 'Seuil de rentabilité',
			description: 'Trouvez le nombre d’unités et le chiffre d’affaires nécessaires chaque mois pour couvrir vos coûts fixes et variables, et le volume de ventes pour atteindre votre objectif de bénéfice.',
		},
		'invoice-generator': {
			slug: 'generateur-de-factures',
			title: 'Générateur de factures gratuit (PDF)',
			name: 'Générateur de factures',
			description: 'Créez une facture professionnelle dans votre navigateur et enregistrez-la en PDF. Lignes, TVA et remise : sans inscription, rien n’est envoyé.',
		},
	},
};

export default meta;
