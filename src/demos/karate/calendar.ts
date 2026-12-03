import { isValidIsoDate } from '../lido/booking/season'
import type { IsoDate } from '../lido/booking/season'
import { CALENDAR_TITLE_MAX_LENGTH, TIME_PATTERN, WEEKDAYS } from './content'
import type { CalendarEntry, CalendarEntryKind } from './content'
import { addDays } from './dates'
import { createListItemId } from './ids'

export type MonthGroup = { key: string; label: string; entries: CalendarEntry[] }

export type CalendarEntryDraft = {
  id: string
  kind: CalendarEntryKind
  title: string
  start: string
  end: string
  time: string
}

const DAYS_BEFORE_NEW_ENTRY = 7

function toUtcDate(date: IsoDate): Date {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}

function formatDayMonthNumeric(date: IsoDate): string {
  return `${date.slice(8, 10)}/${date.slice(5, 7)}`
}

/** Returns the Gregorian Easter Sunday of the year (anonymous Gregorian algorithm). */
export function easterSunday(year: number): IsoDate {
  const goldenNumber = year % 19
  const century = Math.floor(year / 100)
  const yearInCentury = year % 100
  const centuryLeapCorrection = Math.floor(century / 4)
  const centuryOffset = century % 4
  const moonCorrection = Math.floor((century + 8) / 25)
  const moonShift = Math.floor((century - moonCorrection + 1) / 3)
  const epact = (19 * goldenNumber + century - centuryLeapCorrection - moonShift + 15) % 30
  const leapCorrection = Math.floor(yearInCentury / 4)
  const yearOffset = yearInCentury % 4
  const weekdayShift = (32 + 2 * centuryOffset + 2 * leapCorrection - epact - yearOffset) % 7
  const lateCorrection = Math.floor((goldenNumber + 11 * epact + 22 * weekdayShift) / 451)
  const monthNumber = Math.floor((epact + weekdayShift - 7 * lateCorrection + 114) / 31)
  const dayNumber = ((epact + weekdayShift - 7 * lateCorrection + 114) % 31) + 1
  return `${year}-${String(monthNumber).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}`
}

/** Tells whether the entry is over: its last day (end, or start when it has none) is before today. */
export function isEntryPast(entry: CalendarEntry, today: IsoDate): boolean {
  return (entry.end ?? entry.start) < today
}

function compareEntries(first: CalendarEntry, second: CalendarEntry): number {
  if (first.start !== second.start) return first.start < second.start ? -1 : 1
  if (first.time !== second.time) {
    if (first.time === null) return -1
    if (second.time === null) return 1
    return first.time < second.time ? -1 : 1
  }
  return first.title.localeCompare(second.title, 'it')
}

/** Sorts by start date, then untimed entries first, then time, then title; the input is not mutated. */
export function sortEntries(entries: CalendarEntry[]): CalendarEntry[] {
  return [...entries].sort(compareEntries)
}

/** Returns the first entries, in order, that are not over yet. */
export function upcomingEntries(entries: CalendarEntry[], today: IsoDate, limit: number): CalendarEntry[] {
  return sortEntries(entries)
    .filter((entry) => !isEntryPast(entry, today))
    .slice(0, limit)
}

/** Groups sorted entries by the month of their start date, with an Italian label such as "dicembre 2026". */
export function groupEntriesByMonth(entries: CalendarEntry[]): MonthGroup[] {
  const monthFormatter = new Intl.DateTimeFormat('it-IT', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  const groups: MonthGroup[] = []
  for (const entry of sortEntries(entries)) {
    const key = entry.start.slice(0, 7)
    const lastGroup = groups.at(-1)
    if (lastGroup?.key === key) lastGroup.entries.push(entry)
    else groups.push({ key, label: monthFormatter.format(toUtcDate(entry.start)), entries: [entry] })
  }
  return groups
}

/** Formats a date for the calendar badge, for example "lun 07/12". */
export function formatBadgeDate(date: IsoDate): string {
  const weekdayIndex = (toUtcDate(date).getUTCDay() + 6) % 7
  return `${WEEKDAYS[weekdayIndex].short} ${formatDayMonthNumeric(date)}`
}

/** Describes when an entry happens, for example "dal 07/12 al 08/12" or "il 19/12 alle 16:00". */
export function formatEntryWhen(entry: CalendarEntry): string {
  const days = entry.end
    ? `dal ${formatDayMonthNumeric(entry.start)} al ${formatDayMonthNumeric(entry.end)}`
    : `il ${formatDayMonthNumeric(entry.start)}`
  return entry.time ? `${days} alle ${entry.time}` : days
}

/** Converts an entry into the all-string draft used by the editing form. */
export function draftFromEntry(entry: CalendarEntry): CalendarEntryDraft {
  return {
    id: entry.id,
    kind: entry.kind,
    title: entry.title,
    start: entry.start,
    end: entry.end ?? '',
    time: entry.time ?? '',
  }
}

/** Converts a draft back into an entry: the title is trimmed and empty end and time become null. */
export function entryFromDraft(draft: CalendarEntryDraft): CalendarEntry {
  return {
    id: draft.id,
    kind: draft.kind,
    title: draft.title.trim(),
    start: draft.start,
    end: draft.end === '' ? null : draft.end,
    time: draft.time === '' ? null : draft.time,
  }
}

/** Lists the Italian messages explaining why a draft cannot be saved yet. */
export function entryDraftProblems(draft: CalendarEntryDraft): string[] {
  const problems: string[] = []
  const title = draft.title.trim()
  if (title === '') problems.push('Scrivi il titolo.')
  else if (title.length > CALENDAR_TITLE_MAX_LENGTH) {
    problems.push(`Il titolo può avere al massimo ${CALENDAR_TITLE_MAX_LENGTH} caratteri.`)
  }
  const hasValidStart = isValidIsoDate(draft.start)
  if (!hasValidStart) problems.push('Scegli una data di inizio valida.')
  if (draft.end !== '') {
    if (!isValidIsoDate(draft.end)) problems.push('La data di fine non è valida.')
    else if (hasValidStart && draft.end <= draft.start) {
      problems.push('La data di fine deve venire dopo quella di inizio.')
    }
  }
  if (draft.time !== '' && !TIME_PATTERN.test(draft.time)) problems.push("Scrivi l'orario come 18:30.")
  return problems
}

/** Builds an empty event draft starting one week after today, with an id unused by the existing drafts. */
export function createEntryDraft(existing: CalendarEntryDraft[], today: IsoDate, now: number = Date.now()): CalendarEntryDraft {
  return {
    id: createListItemId(
      'entry',
      existing.map((draft) => draft.id),
      now,
    ),
    kind: 'event',
    title: '',
    start: addDays(today, DAYS_BEFORE_NEW_ENTRY),
    end: '',
    time: '',
  }
}
