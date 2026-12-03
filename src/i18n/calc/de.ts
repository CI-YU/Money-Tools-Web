import type { CalcStrings } from '../calc';

/** Gemeinsame Rechner-Texte (Deutsch). */
const de: CalcStrings = {
	currency: 'Währung',
	copyLink: 'Link zu diesem Ergebnis kopieren',
	copied: 'Link kopiert',
	reset: 'Zurücksetzen',
	invalid: 'Gib eine Zahl zwischen {min} und {max} ein.',
	staleNote: 'Korrigiere das markierte Feld, um die Ergebnisse zu aktualisieren.',
	restored: 'Deine letzten Werte wurden aus diesem Browser wiederhergestellt.',
	startOver: 'Neu beginnen',
	staleLabel: 'Veraltet',
	more: 'Weitere Optionen',
	changedCount: '{n} geändert',
	removed: '{name} entfernt.',
	undo: 'Rückgängig',
	scenarios: 'Szenarien',
	conservative: 'Vorsichtig',
	balanced: 'Ausgewogen',
	optimistic: 'Optimistisch',
	downloadCsv: 'Als CSV herunterladen',
	years: 'J.',
	months: 'Monate',
	year: 'Jahr',
	month: 'Monat',
	never: 'Nie',
	duration: {
		year: { one: '{n} Jahr', other: '{n} Jahre' },
		month: { one: '{n} Monat', other: '{n} Monate' },
		join: ' ',
	},
};

export default de;
