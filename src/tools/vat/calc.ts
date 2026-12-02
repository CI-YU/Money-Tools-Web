/** Add or remove VAT / GST / sales tax at any rate. */

export type Mode = 'add' | 'remove';

export interface VatResult {
	net: number;
	tax: number;
	gross: number;
}

export function vat(amount: number, rate: number, mode: Mode): VatResult {
	const r = rate / 100;
	if (mode === 'add') {
		const tax = amount * r;
		return { net: amount, tax, gross: amount + tax };
	}
	const net = amount / (1 + r);
	return { net, tax: amount - net, gross: amount };
}

/** Standard rates (percent). Check your tax authority — rates change. */
export const PRESETS: { id: string; label: string; rate: number }[] = [
	{ id: 'gb', label: 'United Kingdom — VAT 20%', rate: 20 },
	{ id: 'de', label: 'Germany — MwSt 19%', rate: 19 },
	{ id: 'fr', label: 'France — TVA 20%', rate: 20 },
	{ id: 'it', label: 'Italy — IVA 22%', rate: 22 },
	{ id: 'es', label: 'Spain — IVA 21%', rate: 21 },
	{ id: 'nl', label: 'Netherlands — BTW 21%', rate: 21 },
	{ id: 'ie', label: 'Ireland — VAT 23%', rate: 23 },
	{ id: 'se', label: 'Sweden — moms 25%', rate: 25 },
	{ id: 'ch', label: 'Switzerland — MWST 8.1%', rate: 8.1 },
	{ id: 'au', label: 'Australia — GST 10%', rate: 10 },
	{ id: 'nz', label: 'New Zealand — GST 15%', rate: 15 },
	{ id: 'ca', label: 'Canada — GST 5%', rate: 5 },
	{ id: 'jp', label: 'Japan — consumption tax 10%', rate: 10 },
	{ id: 'sg', label: 'Singapore — GST 9%', rate: 9 },
	{ id: 'in', label: 'India — GST 18%', rate: 18 },
];
