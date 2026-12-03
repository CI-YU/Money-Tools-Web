import type { DtiStrings } from '../i18n';

const de: DtiStrings = {
	income: "Monatliches Einkommen",
	incomeHint: "Deutsche Banken rechnen meist mit dem Nettoeinkommen des Haushalts",
	housing: "Miete oder Darlehensrate",
	housingHint: "Inklusive Nebenkosten bzw. Hausgeld",
	car: "Autokredit",
	student: "Studienkredit / BAföG",
	cards: "Kreditkarte und Dispo",
	cardsHint: "Die monatliche Rate, nicht der Saldo",
	other: "Sonstige Kredite",
	otherHint: "Ratenkredite, Unterhalt, Leasing",
	limit: "Grenze der Bank",
	limitHint: "Als Faustregel gelten 35–40 % des Nettoeinkommens",
	dti: "Schuldenquote",
	housingRatio: "Anteil Wohnkosten",
	total: "Monatliche Raten",
	room: "Spielraum bis zur Grenze",
	good: "Deutlich unter der Grenze von {limit}. Rechnerisch wären noch {room} im Monat möglich – das heißt aber nicht, dass du sie ausschöpfen solltest.",
	ok: "Unter der Grenze von {limit}, mit {room} Spielraum im Monat. Damit sind Banken in der Regel zufrieden.",
	high: "Knapp an der Grenze von {limit} – nur {room} Spielraum im Monat. Einen kleinen Kredit vorher abzulösen verbessert deine Chancen.",
	over: "Über der Grenze von {limit}, um {room} im Monat. Baue Schulden ab, nimm ein zweites Einkommen dazu oder leihe dir weniger.",
};

export default de;
