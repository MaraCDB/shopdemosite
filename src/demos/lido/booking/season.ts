export type IsoDate = string
export type Period = 'low' | 'mid' | 'high'

const SEASON_START_MONTH_DAY = '06-01'
const SEASON_END_MONTH_DAY = '09-15'
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/
const MILLISECONDS_PER_DAY = 86_400_000
const SHORT_WEEKDAYS_IT = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab']

function toUtcTimestamp(date: IsoDate): number {
  const [year, month, day] = date.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

function monthDayOf(date: IsoDate): string {
  return date.slice(5)
}

function yearOf(date: IsoDate): number {
  return Number(date.slice(0, 4))
}

function addDays(date: IsoDate, days: number): IsoDate {
  return new Date(toUtcTimestamp(date) + days * MILLISECONDS_PER_DAY).toISOString().slice(0, 10)
}

/** Returns the current date in the local time zone as AAAA-MM-GG. */
export function todayIsoDate(): IsoDate {
  const now = new Date()
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
  return now.toISOString().slice(0, 10)
}

/** Checks the AAAA-MM-GG format and that the date exists in the calendar. */
export function isValidIsoDate(value: string): boolean {
  const match = ISO_DATE_PATTERN.exec(value)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const parsed = new Date(Date.UTC(year, month - 1, day))
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day
}

/** True when the date falls between 1 June and 15 September of its year. */
export function isInSeason(date: IsoDate): boolean {
  if (!isValidIsoDate(date)) return false
  const monthDay = monthDayOf(date)
  return monthDay >= SEASON_START_MONTH_DAY && monthDay <= SEASON_END_MONTH_DAY
}

/** First day of the season of the given year. */
export function seasonStart(year: number): IsoDate {
  return `${year}-${SEASON_START_MONTH_DAY}`
}

/** Last day of the season of the given year. */
export function seasonEnd(year: number): IsoDate {
  return `${year}-${SEASON_END_MONTH_DAY}`
}

/** Earliest bookable date: today when in season, otherwise the opening day of the next season. */
export function firstBookableDate(today: IsoDate): IsoDate {
  const year = yearOf(today)
  if (today > seasonEnd(year)) return seasonStart(year + 1)
  return today < seasonStart(year) ? seasonStart(year) : today
}

/** True when the date is in season and not before today, also in a future year. */
export function isBookable(date: IsoDate, today: IsoDate): boolean {
  return isInSeason(date) && date >= today
}

/** Bookable range from the first bookable date to the end of that season. */
export function bookableRange(today: IsoDate): { min: IsoDate; max: IsoDate } {
  const min = firstBookableDate(today)
  return { min, max: seasonEnd(yearOf(min)) }
}

/** Up to `count` consecutive days from the first bookable date, never past the end of the season. */
export function nextBookableDates(today: IsoDate, count: number): IsoDate[] {
  const { min, max } = bookableRange(today)
  const daysUntilSeasonEnd = Math.round((toUtcTimestamp(max) - toUtcTimestamp(min)) / MILLISECONDS_PER_DAY) + 1
  const length = Math.max(0, Math.min(count, daysUntilSeasonEnd))
  return Array.from({ length }, (_, offset) => addDays(min, offset))
}

/** Price period: low in June and until 15 September, mid in July, high in August. */
export function periodOf(date: IsoDate): Period {
  const month = date.slice(5, 7)
  if (month === '07') return 'mid'
  return month === '08' ? 'high' : 'low'
}

/** True on Saturday and Sunday. */
export function isWeekend(date: IsoDate): boolean {
  const weekday = new Date(toUtcTimestamp(date)).getUTCDay()
  return weekday === 0 || weekday === 6
}

/** Formats the date in Italian, for example "martedì 13 luglio 2027". */
export function formatDateIt(date: IsoDate): string {
  return new Intl.DateTimeFormat('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(toUtcTimestamp(date)))
}

/** Formats the date in a short Italian form, for example "sab 10/7". */
export function formatShortDateIt(date: IsoDate): string {
  const weekday = SHORT_WEEKDAYS_IT[new Date(toUtcTimestamp(date)).getUTCDay()]
  const [, month, day] = date.split('-').map(Number)
  return `${weekday} ${day}/${month}`
}
