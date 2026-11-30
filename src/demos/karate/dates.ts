import type { IsoDate } from '../lido/booking/season'

const MILLISECONDS_PER_DAY = 86_400_000

function toUtcTimestamp(date: IsoDate): number {
  const [year, month, day] = date.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

/** Returns the date shifted by the given number of days (negative values go back). */
export function addDays(date: IsoDate, days: number): IsoDate {
  return new Date(toUtcTimestamp(date) + days * MILLISECONDS_PER_DAY).toISOString().slice(0, 10)
}

/** Formats day and month in Italian, for example "12 nov" (short) or "3 settembre" (long). */
export function formatDayMonthIt(date: IsoDate, style: 'short' | 'long'): string {
  return new Intl.DateTimeFormat('it-IT', {
    day: 'numeric',
    month: style,
    timeZone: 'UTC',
  }).format(new Date(toUtcTimestamp(date)))
}
