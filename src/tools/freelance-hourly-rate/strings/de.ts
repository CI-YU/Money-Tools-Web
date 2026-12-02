import type { RateStrings } from '../i18n';

const de: RateStrings = {
	takeHome: 'Gewünschtes Nettoeinkommen pro Jahr',
	takeHomeHint: 'Nach Einkommensteuer – was dir ein vergleichbares Gehalt netto lassen würde',
	expenses: 'Betriebsausgaben pro Jahr',
	expensesHint: 'Software, Ausstattung, Versicherungen, Steuerberatung, Krankenversicherung, Altersvorsorge…',
	taxRate: 'Steuersatz auf den Gewinn',
	taxHint: 'Einkommensteuer + Sozialabgaben für Selbstständige',
	hoursPerWeek: 'Arbeitsstunden pro Woche',
	weeksOff: 'Freie Wochen pro Jahr',
	weeksOffHint: 'Urlaub, Feiertage und Krankheitstage',
	billablePct: 'Abrechenbarer Anteil deiner Zeit',
	billableHint: 'Der Rest ist Verwaltung, Akquise, Rechnungen und Weiterbildung',
	buffer: 'Sicherheitspuffer',
	bufferHint: 'Für ruhige Monate und säumige Kunden',
	hourly: 'Mindest-Stundensatz',
	daily: 'Tagessatz (8 Stunden)',
	monthly: 'Nötiger Umsatz pro Monat',
	hours: 'Abrechenbare Stunden pro Jahr',
	summary: 'Um {takeHome} netto zu verdienen, brauchst du {revenue} Umsatz pro Jahr aus {hours} abrechenbaren Stunden in {weeks} Arbeitswochen.',
	impossible: 'Mit 0 abrechenbaren Stunden funktioniert kein Stundensatz – erhöhe die Stunden, den abrechenbaren Anteil oder die Arbeitswochen.',
	splitTitle: 'Wohin dein Jahresumsatz fließt',
	partTakeHome: 'Nettoeinkommen',
	partTax: 'Steuern & Abgaben',
	partExpenses: 'Betriebsausgaben',
	partBuffer: 'Sicherheitspuffer',
	billableTitle: 'Dein Stundensatz bei unterschiedlichem abrechenbarem Anteil',
	billableCol: 'Abrechenbarer Anteil',
	hoursCol: 'Abrechenbare Stunden / Jahr',
	rateCol: 'Stundensatz',
};

export default de;
