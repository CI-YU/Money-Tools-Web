import type { AffordStrings } from '../i18n';

const de: AffordStrings = {
	income: 'Haushaltseinkommen pro Jahr',
	incomeHint: 'Deutsche Banken rechnen meist mit dem Nettoeinkommen',
	debts: 'Andere Kreditraten pro Monat',
	debtsHint: 'Autokredit, Ratenkredit, Kreditkarte',
	down: 'Eigenkapital',
	rate: 'Sollzins',
	years: 'Laufzeit',
	costs: 'Grundsteuer, Versicherung & Nebenkosten',
	costsHint: '% des Kaufpreises pro Jahr',
	housingLimit: 'Grenze für Wohnkosten',
	housingLimitHint: '% des Monatseinkommens für Rate, Steuer und Versicherung',
	debtLimit: 'Grenze für alle Raten',
	debtLimitHint: '% des Monatseinkommens für Wohnen plus andere Kredite',
	price: 'Leistbarer Kaufpreis',
	loan: 'Darlehensbetrag',
	payment: 'Monatliche Wohnkosten',
	dti: 'Anteil der Raten am Einkommen',
	summaryHousing: 'Du kannst dir eine Immobilie für etwa {price} leisten. Die Grenze sind hier die Wohnkosten von {limit} deines Einkommens, also {payment} im Monat.',
	summaryDebt: 'Du kannst dir eine Immobilie für etwa {price} leisten. Die Grenze sind deine anderen Kredite: Alle Raten zusammen sollten höchstens {limit} deines Einkommens ausmachen, für das Wohnen bleiben {payment} im Monat.',
	overLimit: 'Deine anderen Kreditraten schöpfen die Grenze bereits aus, deshalb würde eine Bank mit diesen Werten kein Darlehen geben. Am meisten hilft es, Kredite abzubauen oder mehr Eigenkapital einzusetzen.',
	breakdownTitle: 'Dein monatliches Budget',
	loanPayment: 'Darlehensrate (Zins und Tilgung)',
	monthlyCosts: 'Grundsteuer, Versicherung & Nebenkosten',
	left: 'Übriges Einkommen nach diesen Zahlungen',
	ratesTitle: 'Wenn sich der Zins ändert',
};

export default de;
