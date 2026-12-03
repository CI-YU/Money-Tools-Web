import type { CalcStrings } from '../calc';

/** Strings shared by every calculator form (Spanish). */
const es: CalcStrings = {
	currency: 'Moneda',
	copyLink: 'Copiar enlace a este resultado',
	copied: 'Enlace copiado',
	reset: 'Restablecer',
	invalid: 'Introduce un número entre {min} y {max}.',
	staleNote: 'Corrige el campo resaltado para actualizar estos resultados.',
	restored: 'Hemos recuperado tus últimos valores guardados en este navegador.',
	startOver: 'Empezar de nuevo',
	staleLabel: 'Desactualizado',
	more: 'Más opciones',
	changedCount: '{n} cambiado(s)',
	removed: 'Se ha quitado {name}.',
	undo: 'Deshacer',
	scenarios: 'Escenarios',
	conservative: 'Prudente',
	balanced: 'Equilibrado',
	optimistic: 'Optimista',
	downloadCsv: 'Descargar CSV',
	years: 'años',
	months: 'meses',
	year: 'Año',
	month: 'Mes',
	never: 'Nunca',
	duration: {
		year: { one: '{n} año', other: '{n} años' },
		month: { one: '{n} mes', other: '{n} meses' },
		join: ' y ',
	},
};

export default es;
