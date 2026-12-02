import type { VatStrings } from '../i18n';

const de: VatStrings = {
	amount: 'Betrag',
	mode: 'Ich möchte',
	add: 'MwSt. aufschlagen (Preis ist netto)',
	remove: 'MwSt. herausrechnen (Preis ist brutto)',
	country: 'Land / Steuersatz',
	custom: 'Eigener Steuersatz',
	rate: 'MwSt.-Satz',
	net: 'Netto (ohne MwSt.)',
	tax: 'MwSt.-Betrag',
	gross: 'Brutto (inkl. MwSt.)',
	formulaAdd: 'Brutto = {net} × (1 + {rate}) = {gross}',
	formulaRemove: 'Netto = {gross} ÷ (1 + {rate}) = {net}',
	othersTitle: 'Derselbe Betrag mit den Regelsätzen anderer Länder',
	countryCol: 'Land',
	rateCol: 'Satz',
	ratesNote: 'Regelsätze Stand 2026. Viele Länder haben zusätzlich ermäßigte Sätze für Lebensmittel, Bücher, Nahverkehr und mehr – frag im Zweifel beim Finanzamt nach.',
};

export default de;
