/**
 * Formata hora e minutos para "HH:mm"
 */
export function formatTime(hours: number, minutes: number): string {
  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  return `${h}:${m}`;
}

/**
 * Converte string "HH:mm" para objeto { hours, minutes }
 */
export function parseTime(time: string): { hours: number; minutes: number } {
  const [hours, minutes] = time.split(':').map(Number);
  return { hours, minutes };
}

/**
 * Verifica se um horário está entre dois outros horários
 * @param current - Horário atual "HH:mm"
 * @param start - Horário de início "HH:mm"
 * @param end - Horário de fim "HH:mm"
 */
export function isTimeInRange(current: string, start: string, end: string): boolean {
  const currentMinutes = timeToMinutes(current);
  const startMinutes = timeToMinutes(start);
  const endMinutes = timeToMinutes(end);

  return currentMinutes >= startMinutes && currentMinutes < endMinutes;
}

/**
 * Compara dois horários (para ordenação)
 * Retorna: -1 se time1 < time2, 0 se iguais, 1 se time1 > time2
 */
export function compareTime(time1: string, time2: string): number {
  const minutes1 = timeToMinutes(time1);
  const minutes2 = timeToMinutes(time2);

  if (minutes1 < minutes2) return -1;
  if (minutes1 > minutes2) return 1;
  return 0;
}

/**
 * Converte "HH:mm" para minutos totais (desde 00:00)
 */
export function timeToMinutes(time: string): number {
  const { hours, minutes } = parseTime(time);
  return hours * 60 + minutes;
}

/**
 * Converte minutos totais para "HH:mm"
 */
export function minutesToTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return formatTime(hours, minutes);
}

/**
 * Retorna o horário atual no formato "HH:mm"
 */
export function getCurrentTime(): string {
  const now = new Date();
  return formatTime(now.getHours(), now.getMinutes());
}

/**
 * Valida se uma string é um horário válido no formato "HH:mm"
 */
export function isValidTime(time: string): boolean {
  const regex = /^([0-1][0-9]|2[0-3]):([0-5][0-9])$/;
  return regex.test(time);
}

/**
 * Calcula a duração entre dois horários em minutos
 */
export function getDuration(startTime: string, endTime: string): number {
  const start = timeToMinutes(startTime);
  const end = timeToMinutes(endTime);
  return end - start;
}

/**
 * Formata duração em minutos para string legível (ex: "1h 30min")
 */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}min`;
}
