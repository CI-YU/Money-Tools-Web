import type { CalcStrings } from '../calc';

/** Chaînes communes à tous les calculateurs (français). */
const fr: CalcStrings = {
	currency: 'Devise',
	copyLink: 'Copier le lien vers ce résultat',
	copied: 'Lien copié',
	reset: 'Réinitialiser',
	invalid: 'Saisissez un nombre entre {min} et {max}.',
	staleNote: 'Corrigez le champ en surbrillance pour mettre à jour ces résultats.',
	restored: 'Vos dernières valeurs ont été restaurées depuis ce navigateur.',
	startOver: 'Recommencer',
	staleLabel: 'Pas à jour',
	more: 'Plus d’options',
	changedCount: '{n} modifié(s)',
	removed: '{name} supprimé.',
	undo: 'Annuler',
	scenarios: 'Scénarios',
	conservative: 'Prudent',
	balanced: 'Équilibré',
	optimistic: 'Optimiste',
	downloadCsv: 'Télécharger en CSV',
	years: 'ans',
	months: 'mois',
	year: 'Année',
	month: 'Mois',
	never: 'Jamais',
	duration: {
		year: { one: '{n} an', other: '{n} ans' },
		month: { one: '{n} mois', other: '{n} mois' },
		join: ' et ',
	},
};

export default fr;
