/**
 * Formata uma data para o padrão "YYYY-MM-DD"
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Retorna o dia da semana (0 = Domingo, 6 = Sábado)
 */
export function getWeekDay(date: Date): number {
  return date.getDay();
}

/**
 * Adiciona dias a uma data
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Verifica se duas datas são do mesmo dia
 */
export function isSameDay(date1: Date, date2: Date): boolean {
  return formatDate(date1) === formatDate(date2);
}

/**
 * Retorna os nomes abreviados dos dias da semana
 */
export function getWeekDaysShort(): string[] {
  return ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
}

/**
 * Retorna os nomes completos dos dias da semana
 */
export function getWeekDaysFull(): string[] {
  return ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
}

/**
 * Converte uma string "YYYY-MM-DD" para Date
 */
export function parseDate(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Retorna a data de hoje no formato "YYYY-MM-DD"
 */
export function getTodayString(): string {
  return formatDate(new Date());
}

/**
 * Retorna a data de hoje
 */
export function getToday(): Date {
  const now = new Date();
  // Zera as horas para comparação de dias
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/**
 * Formata uma data para exibição (ex: "15 de Novembro")
 */
export function formatDateDisplay(date: Date): string {
  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  return `${date.getDate()} de ${months[date.getMonth()]}`;
}

/**
 * Retorna array com as 7 datas da semana (começando do domingo)
 */
export function getWeekDates(referenceDate: Date = new Date()): Date[] {
  const dates: Date[] = [];
  const currentDay = referenceDate.getDay(); // 0 = Dom, 6 = Sáb

  // Volta para o domingo da semana
  const sunday = addDays(referenceDate, -currentDay);

  for (let i = 0; i < 7; i++) {
    dates.push(addDays(sunday, i));
  }

  return dates;
}
