/** Invoice totals. Discount is a fixed amount applied before tax. */

export interface LineItem {
	description: string;
	quantity: number;
	unitPrice: number;
}

export interface InvoiceTotals {
	lines: number[];
	subtotal: number;
	discount: number;
	taxable: number;
	tax: number;
	total: number;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function totals(items: LineItem[], discount: number, taxRate: number): InvoiceTotals {
	const lines = items.map((i) => round2((Number.isFinite(i.quantity) ? i.quantity : 0) * (Number.isFinite(i.unitPrice) ? i.unitPrice : 0)));
	const subtotal = round2(lines.reduce((a, b) => a + b, 0));
	const d = Math.min(Math.max(0, discount || 0), subtotal);
	const taxable = round2(subtotal - d);
	const tax = round2((taxable * (taxRate || 0)) / 100);
	return { lines, subtotal, discount: d, taxable, tax, total: round2(taxable + tax) };
}

export function addDays(isoDate: string, days: number): string {
	const d = new Date(`${isoDate}T00:00:00Z`);
	if (Number.isNaN(d.getTime())) return '';
	d.setUTCDate(d.getUTCDate() + days);
	return d.toISOString().slice(0, 10);
}
