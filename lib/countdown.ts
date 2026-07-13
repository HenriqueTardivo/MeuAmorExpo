/** Utilitários de contagem regressiva para datas importantes. */

const MS_PER_DAY = 1000 * 60 * 60 * 24;

/** Dias restantes até a data (>= 0). Datas passadas retornam 0. */
export function daysUntil(date: Date, from: Date = new Date()): number {
  const start = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const end = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.max(0, Math.round((end - start) / MS_PER_DAY));
}

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

/** Formata uma data como "20 de dezembro". */
export function formatDatePtBr(date: Date): string {
  return `${date.getDate()} de ${MESES[date.getMonth()]}`;
}

/** Formata uma data completa como "20 de dezembro de 1995". */
export function formatFullDatePtBr(date: Date): string {
  return `${formatDatePtBr(date)} de ${date.getFullYear()}`;
}

/** Texto "N dias restantes" / "Hoje" / "Amanhã". */
export function daysLabel(days: number): string {
  if (days === 0) return 'Hoje';
  if (days === 1) return 'Amanhã';
  return `${days} dias`;
}
