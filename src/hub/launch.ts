/**
 * Datas de lançamento (AAAA-MM-DD) e a contagem regressiva, no fuso de quem abre a página. A contagem é em dias de
 * calendário: 1 na véspera, 0 no próprio dia e negativa depois, sem depender da hora em que a página foi aberta.
 */

export function launchDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function daysUntil(iso: string, now: Date = new Date()): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  // arredonda: um dia com mudança de horário de verão tem 23 ou 25 horas
  return Math.round((launchDate(iso).getTime() - today.getTime()) / 86_400_000)
}

/** "faltam 26 dias", "falta 1 dia", "é hoje" ou "já lançado" */
export function countdown(days: number): string {
  if (days > 1) return `faltam ${days} dias`
  if (days === 1) return 'falta 1 dia'
  if (days === 0) return 'é hoje'
  return 'já lançado'
}

/** "14 de dezembro de 2026" */
export const longDate = (iso: string) => launchDate(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

/** "14/12" */
export const shortDate = (iso: string) => launchDate(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
