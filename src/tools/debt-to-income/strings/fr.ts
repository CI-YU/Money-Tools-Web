import type { DtiStrings } from '../i18n';

const fr: DtiStrings = {
	income: "Revenus mensuels",
	incomeHint: "En France : revenus nets avant impôt du foyer",
	housing: "Loyer ou mensualité de crédit immobilier",
	housingHint: "Assurance emprunteur comprise",
	car: "Crédit auto",
	student: "Prêt étudiant",
	cards: "Crédit renouvelable",
	cardsHint: "La mensualité, pas le solde",
	other: "Autres crédits",
	otherHint: "Prêts personnels, LOA, pensions versées",
	limit: "Plafond de la banque",
	limitHint: "En France, le HCSF fixe le taux d’effort maximal à 35 %",
	dti: "Taux d’endettement",
	housingRatio: "Part du logement",
	total: "Mensualités de crédit",
	room: "Marge sous le plafond",
	good: "Bien en dessous du plafond de {limit}. Vous pourriez supporter jusqu’à {room} de mensualités en plus, sans que ce soit forcément souhaitable.",
	ok: "Sous le plafond de {limit}, avec {room} de marge par mois. C’est en général suffisant pour la banque.",
	high: "Proche du plafond de {limit} : seulement {room} de marge par mois. Solder un petit crédit avant de déposer votre dossier améliorera vos chances.",
	over: "Au-dessus du plafond de {limit} de {room} par mois. Remboursez des crédits, ajoutez les revenus d’un co-emprunteur ou empruntez moins.",
};

export default fr;
