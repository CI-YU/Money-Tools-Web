import type { CarStrings } from '../i18n';

const de: CarStrings = {
	price: 'Fahrzeugpreis',
	down: 'Anzahlung',
	tradeIn: 'Wert der Inzahlungnahme',
	tradeInOwed: 'Restschuld auf dem Altwagen',
	tradeInOwedHint: 'Eine Restschuld über dem Wert des Altwagens wird zum neuen Kredit addiert',
	taxRate: 'Steuer auf den Kaufpreis',
	taxHint: 'Wird auf Preis minus Inzahlungnahme berechnet. In Deutschland ist die MwSt. meist schon im Preis enthalten – dann 0 eingeben.',
	fees: 'Mitfinanzierte Gebühren',
	feesHint: 'Zulassung, Überführung, Bearbeitungsgebühren',
	rate: 'Effektiver Jahreszins',
	months: 'Laufzeit',
	monthsUnit: 'Monate',
	payment: 'Monatliche Rate',
	financed: 'Finanzierter Betrag',
	totalInterest: 'Zinsen gesamt',
	totalCost: 'Gesamtkosten des Autos',
	summary: 'Du finanzierst {financed} (inklusive {tax} Steuer und {fees} Gebühren). Über {term} zahlst du {interest} Zinsen – das Auto kostet dich also insgesamt {total}.',
	negative: 'Achtung: {amount} Restschuld aus deinem Altwagen werden in diesen Kredit übernommen.',
	termsTitle: 'Laufzeiten vergleichen',
	termCol: 'Laufzeit',
};

export default de;
