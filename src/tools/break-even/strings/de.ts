import type { BreakEvenStrings } from '../i18n';

const de: BreakEvenStrings = {
	fixed: 'Fixkosten pro Monat',
	fixedHint: 'Miete, Gehälter, Software, Versicherungen – Kosten, die sich nicht mit dem Absatz ändern',
	price: 'Preis pro Einheit',
	priceHint: 'Pro Produkt, Kunde, Termin oder Stunde',
	variable: 'Variable Kosten pro Einheit',
	variableHint: 'Material, Versand, Zahlungsgebühren, Provisionen',
	target: 'Gewinnziel pro Monat',
	units: 'Break-Even-Menge / Monat',
	revenue: 'Break-Even-Umsatz / Monat',
	contribution: 'Deckungsbeitrag pro Einheit',
	unitsTarget: 'Menge für dein Gewinnziel',
	summary: 'Jeder Verkauf trägt {contribution} ({margin} des Preises) zur Deckung der Fixkosten bei. Du brauchst {units} Einheiten ({revenue}) pro Monat für den Break-Even und {unitsTarget} Einheiten ({revenueTarget}), um {target} Gewinn zu machen.',
	impossible: 'Der Preis deckt die variablen Kosten nicht – mehr Verkäufe bedeuten also höhere Verluste. Erhöhe den Preis oder senke die variablen Kosten.',
	chartTitle: 'Umsatz vs. Gesamtkosten',
	revenueLine: 'Umsatz',
	costLine: 'Gesamtkosten',
	unitsAxis: 'Einheiten',
	priceTitle: 'Break-Even bei anderen Preisen',
	priceCol: 'Preis',
	unitsCol: 'Break-Even-Menge',
};

export default de;
