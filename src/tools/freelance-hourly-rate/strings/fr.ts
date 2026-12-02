import type { RateStrings } from '../i18n';

const fr: RateStrings = {
	takeHome: 'Revenu net souhaité par an',
	takeHomeHint: 'Après impôt sur le revenu : ce que vous laisserait un salaire équivalent',
	expenses: 'Frais professionnels par an',
	expensesHint: 'Logiciels, matériel, assurances, expert-comptable, mutuelle, retraite…',
	taxRate: 'Taux d’imposition sur le bénéfice',
	taxHint: 'Impôt sur le revenu + cotisations sociales',
	hoursPerWeek: 'Heures travaillées par semaine',
	weeksOff: 'Semaines non travaillées par an',
	weeksOffHint: 'Congés, jours fériés et arrêts maladie',
	billablePct: 'Part facturable de votre temps',
	billableHint: 'Le reste : administratif, prospection, facturation et formation',
	buffer: 'Marge de sécurité',
	bufferHint: 'Pour les mois creux et les retards de paiement',
	hourly: 'Taux horaire minimum',
	daily: 'TJM (8 heures)',
	monthly: 'Chiffre d’affaires nécessaire par mois',
	hours: 'Heures facturables par an',
	summary: 'Pour gagner {takeHome} net, il vous faut {revenue} de chiffre d’affaires par an, avec {hours} heures facturables réparties sur {weeks} semaines travaillées.',
	impossible: 'Avec 0 heure facturable, aucun taux ne fonctionne : augmentez les heures, la part facturable ou les semaines travaillées.',
	splitTitle: 'Répartition d’une année de chiffre d’affaires',
	partTakeHome: 'Revenu net',
	partTax: 'Impôts et cotisations',
	partExpenses: 'Frais professionnels',
	partBuffer: 'Marge de sécurité',
	billableTitle: 'Votre taux selon la part facturable',
	billableCol: 'Part facturable',
	hoursCol: 'Heures facturables / an',
	rateCol: 'Taux horaire',
};

export default fr;
