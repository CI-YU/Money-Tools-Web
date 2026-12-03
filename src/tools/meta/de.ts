import type { LocaleMeta } from '../registry';

/** Deutsche Titel, Beschreibungen und URL-Slugs. */
const meta: LocaleMeta = {
	categories: {
		'personal-finance': 'private-finanzen',
		freelance: 'freelancer',
		tax: 'steuern',
	},
	tools: {
		'compound-interest': {
			slug: 'zinseszinsrechner',
			title: 'Zinseszinsrechner',
			name: 'Zinseszins',
			description: 'Kostenloser Zinseszinsrechner mit monatlicher Sparrate, Zinsintervall und Inflation. Sieh dein Guthaben Jahr für Jahr – läuft privat in deinem Browser.',
		},
		'mortgage-overpayment': {
			slug: 'sondertilgung-rechner',
			title: 'Sondertilgungsrechner für die Baufinanzierung',
			name: 'Sondertilgung',
			description: 'Sieh, wie viel Zinsen und Zeit du sparst, wenn du deinen Immobilienkredit monatlich, jährlich oder per Einmalzahlung sondertilgst. Kostenlos, privat, mit jeder Währung.',
		},
		'rent-vs-buy': {
			slug: 'mieten-oder-kaufen-rechner',
			title: 'Mieten oder Kaufen Rechner',
			name: 'Mieten oder kaufen',
			description: 'Solltest du mieten oder kaufen? Vergleiche dein Vermögen über die Zeit mit Kredit, Grundsteuer, Instandhaltung, Kauf- und Verkaufskosten und Anlagerenditen.',
		},
		'mortgage-affordability': {
			slug: 'wie-viel-haus-kann-ich-mir-leisten',
			title: 'Wie viel Haus kann ich mir leisten? Rechner',
			name: 'Leistbarer Kaufpreis',
			description: 'Berechne, wie viel Immobilie du dir mit deinem Einkommen, deinen Krediten, deinem Eigenkapital und dem aktuellen Zins leisten kannst. Kostenlos und privat.',
		},
		'investment-return': {
			slug: 'rendite-rechner',
			title: 'Renditerechner: ROI und jährliche Rendite (CAGR)',
			name: 'Renditerechner',
			description: 'Berechne die Gesamtrendite (ROI) und die durchschnittliche jährliche Rendite (CAGR) einer Geldanlage aus Einsatz, heutigem Wert und Anlagedauer.',
		},
		'refinance': {
			slug: 'umschuldung-rechner',
			title: 'Umschuldungsrechner: Lohnt sich eine Anschlussfinanzierung?',
			name: 'Umschuldung',
			description: 'Vergleiche dein Darlehen mit einem neuen Zins: monatliche Ersparnis, ab wann sich die Kosten lohnen und die Ersparnis über die gesamte Laufzeit.',
		},
		'withdrawal': {
			slug: 'entnahmerechner',
			title: 'Entnahmerechner: Wie lange reicht mein Geld?',
			name: 'Wie lange reicht mein Geld',
			description: 'Sieh, wie lange dein Vermögen bei monatlichen Entnahmen reicht, die mit der Inflation steigen, und wie viel du 20 oder 30 Jahre lang entnehmen kannst.',
		},
		'budget': {
			slug: '50-30-20-regel-rechner',
			title: '50-30-20-Regel: Budgetrechner',
			name: '50-30-20-Budget',
			description: 'Teile dein Nettoeinkommen nach der 50-30-20-Regel oder eigenen Anteilen in Fixkosten, Wünsche und Sparen auf und sieh, was aus dem Sparanteil wird.',
		},
		'net-worth': {
			slug: 'vermoegensrechner',
			title: 'Vermögensrechner: Nettovermögen berechnen',
			name: 'Nettovermögen',
			description: 'Rechne zusammen, was du besitzt und was du schuldest, und sieh dein Nettovermögen, deine Schuldenquote und woraus dein Vermögen besteht.',
		},
		'debt-to-income': {
			slug: 'schuldenquote-rechner',
			title: 'Schuldenquote berechnen: Wie viel Kredit ist tragbar?',
			name: 'Schuldenquote',
			description: 'Berechne, welcher Anteil deines Einkommens in Kreditraten fließt, wie weit du von der Grenze der Bank entfernt bist und wie viel Rate noch passt.',
		},
		'pay-raise': {
			slug: 'gehaltserhoehung-rechner',
			title: 'Gehaltserhöhung berechnen: Was bleibt nach Inflation?',
			name: 'Gehaltserhöhung',
			description: 'Sieh dein neues Gehalt, das Plus pro Monat und Stunde und ob die Erhöhung die Inflation schlägt – plus dein Gehalt in fünf Jahren in heutigem Geld.',
		},
		'fire': {
			slug: 'fire-rechner',
			title: 'FIRE-Rechner: Wann kann ich früher in Rente gehen?',
			name: 'FIRE / Frührente',
			description: 'Finde deine FIRE-Zahl und wie viele Jahre es bis zur finanziellen Unabhängigkeit dauert – basierend auf Einkommen, Ausgaben, Ersparnissen und der 4-%-Regel. Kostenlos und privat.',
		},
		'debt-payoff': {
			slug: 'schulden-tilgungsrechner',
			title: 'Schuldenrechner: Schneeball vs. Lawine',
			name: 'Schuldentilgungsplan',
			description: 'Plane deinen Weg aus Kreditkarten- und Kreditschulden. Vergleiche Schneeball- und Lawinenmethode, sieh dein schuldenfreies Datum und die gesparten Zinsen.',
		},
		'freelance-hourly-rate': {
			slug: 'stundensatz-rechner',
			title: 'Stundensatz-Rechner für Freelancer',
			name: 'Freelancer-Stundensatz',
			description: 'Berechne den Mindest-Stunden- und Tagessatz als Freelancer oder Selbstständiger – aus Wunsch-Nettoeinkommen, Steuern, Ausgaben, Urlaub und abrechenbaren Stunden.',
		},
		'loan-payment': {
			slug: 'kreditrechner',
			title: 'Kreditrechner: Monatliche Rate berechnen',
			name: 'Kreditrate',
			description: 'Berechne Monatsrate, Gesamtzinsen und Tilgungsplan für jeden Kredit mit festem Zins – Ratenkredit, Studienkredit oder Geschäftskredit. Kostenlos und privat.',
		},
		'car-loan': {
			slug: 'autokredit-rechner',
			title: 'Autokredit-Rechner',
			name: 'Autokredit',
			description: 'Schätze deine monatliche Autorate mit Anzahlung, Inzahlungnahme, Steuern und Gebühren und vergleiche Laufzeiten von 24 bis 84 Monaten nebeneinander.',
		},
		'savings-goal': {
			slug: 'sparrechner',
			title: 'Sparziel-Rechner',
			name: 'Sparziel',
			description: 'Wie viel musst du jeden Monat sparen, um dein Ziel zu erreichen? Mit vorhandenem Ersparten und Zinsen, inklusive Monat-für-Monat-Diagramm.',
		},
		'salary-hourly': {
			slug: 'gehalt-stundenlohn-rechner',
			title: 'Gehalt in Stundenlohn umrechnen',
			name: 'Gehalt ↔ Stundenlohn',
			description: 'Rechne dein Gehalt zwischen Stunden-, Tages-, Wochen-, Zweiwochen-, Monats- und Jahresbetrag um. Passe Wochenstunden und bezahlte Wochen an deinen Job an.',
		},
		'profit-margin': {
			slug: 'gewinnmarge-rechner',
			title: 'Gewinnmarge & Aufschlag berechnen',
			name: 'Marge & Aufschlag',
			description: 'Berechne Gewinnmarge und Aufschlag aus Kosten und Preis oder finde den Preis für eine Zielmarge. Mit Umrechnungstabelle von Marge zu Aufschlag.',
		},
		'vat': {
			slug: 'mehrwertsteuer-rechner',
			title: 'Mehrwertsteuerrechner: MwSt. hinzufügen oder herausrechnen',
			name: 'MwSt. / USt.',
			description: 'Mehrwertsteuer zu jedem Satz aufschlagen oder herausrechnen – mit Regelsätzen für Deutschland, Österreich, die Schweiz, weitere EU-Länder, Großbritannien, Australien, Kanada, Japan und mehr.',
		},
		'credit-card-payoff': {
			slug: 'kreditkarte-abbezahlen-rechner',
			title: 'Rechner: Kreditkartenschulden abbezahlen',
			name: 'Kreditkarte abbezahlen',
			description: 'Sieh, wie lange es dauert, eine Kreditkarte abzubezahlen, und wie viel Zinsen du zahlst – mit fester Rate oder Zieldatum, im Vergleich zur Mindestzahlung.',
		},
		'retirement': {
			slug: 'rentenrechner',
			title: 'Rentenrechner: Altersvorsorge planen',
			name: 'Altersvorsorge',
			description: 'Prognostiziere dein Vorsorgevermögen und das jährliche Einkommen daraus – in künftigem und heutigem Geld, mit Sparraten, Rendite und Inflation.',
		},
		'inflation': {
			slug: 'inflationsrechner',
			title: 'Inflationsrechner: Künftige Preise & Kaufkraft',
			name: 'Inflation',
			description: 'Sieh, was heutige Preise in Zukunft kosten und wie Inflation die Kaufkraft deines Geldes schmälert – plus deine reale Rendite nach Inflation.',
		},
		'emergency-fund': {
			slug: 'notgroschen-rechner',
			title: 'Notgroschen-Rechner',
			name: 'Notgroschen',
			description: 'Wie groß sollte dein Notgroschen sein? Addiere deine monatlichen Fixkosten, wähle die Anzahl der Monate und sieh, wie lange der Aufbau dauert.',
		},
		'break-even': {
			slug: 'break-even-rechner',
			title: 'Break-Even-Rechner',
			name: 'Break-Even',
			description: 'Finde heraus, wie viele Einheiten und wie viel Umsatz du pro Monat brauchst, um Fix- und variable Kosten zu decken – und wie viele Verkäufe dein Gewinnziel erreichen.',
		},
		'invoice-generator': {
			slug: 'rechnung-erstellen',
			title: 'Kostenloser Rechnungsgenerator (PDF)',
			name: 'Rechnungsgenerator',
			description: 'Erstelle eine professionelle Rechnung in deinem Browser und speichere sie als PDF. Positionen, Steuer und Rabatt – ohne Anmeldung, nichts wird hochgeladen.',
		},
	},
};

export default meta;
