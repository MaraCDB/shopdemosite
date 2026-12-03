import type { IsoDate } from '../lido/booking/season'
import { easterSunday, sortEntries, upcomingEntries } from './calendar'
import type { CalendarEntry, CalendarEntryKind, WeekdayId } from './content'
import { WEEKDAYS } from './content'
import { addDays } from './dates'
import { seasonOf } from './season'

const UPCOMING_ENTRIES_TARGET = 6
const DAYS_IN_WEEK = 7
const OPEN_LESSON_OFFSET_DAYS = 5
const EASTER_BREAK_DAYS_BEFORE = 3
const EASTER_BREAK_DAYS_AFTER = 2

function weekdayIndexOf(date: IsoDate): number {
  const [year, month, day] = date.split('-').map(Number)
  return (new Date(Date.UTC(year, month - 1, day)).getUTCDay() + 6) % 7
}

function weekdayIndexById(weekday: WeekdayId): number {
  return WEEKDAYS.findIndex((candidate) => candidate.id === weekday)
}

function firstWeekdayOnOrAfter(date: IsoDate, weekday: WeekdayId): IsoDate {
  return addDays(date, (weekdayIndexById(weekday) - weekdayIndexOf(date) + DAYS_IN_WEEK) % DAYS_IN_WEEK)
}

function lastWeekdayOnOrBefore(date: IsoDate, weekday: WeekdayId): IsoDate {
  return addDays(date, -((weekdayIndexOf(date) - weekdayIndexById(weekday) + DAYS_IN_WEEK) % DAYS_IN_WEEK))
}

function nthWeekdayOfMonth(year: number, month: string, weekday: WeekdayId, occurrence: number): IsoDate {
  return addDays(firstWeekdayOnOrAfter(`${year}-${month}-01`, weekday), (occurrence - 1) * DAYS_IN_WEEK)
}

type SampleEntryDetails = { start: IsoDate; end?: IsoDate; time?: string }

function sampleEntry(
  slug: string,
  seasonYear: number,
  kind: CalendarEntryKind,
  title: string,
  details: SampleEntryDetails,
): CalendarEntry {
  return {
    id: `sample-${slug}-${seasonYear}`,
    kind,
    title,
    start: details.start,
    end: details.end ?? null,
    time: details.time ?? null,
  }
}

/** Returns the sample calendar of the season that starts in September of the given year. */
export function seasonSampleEntries(startYear: number): CalendarEntry[] {
  const nextYear = startYear + 1
  const firstDay = firstWeekdayOnOrAfter(`${startYear}-09-05`, 'mon')
  const easter = easterSunday(nextYear)
  const entry = (slug: string, kind: CalendarEntryKind, title: string, details: SampleEntryDetails) =>
    sampleEntry(slug, startYear, kind, title, details)
  return [
    entry('course-start', 'event', 'Inizio dei corsi', { start: firstDay }),
    entry('open-lesson', 'event', 'Lezione aperta per i nuovi iscritti', {
      start: addDays(firstDay, OPEN_LESSON_OFFSET_DAYS),
      time: '10:00',
    }),
    entry('all-saints', 'closure', 'Ognissanti', { start: `${startYear}-11-01` }),
    entry('immaculate-conception', 'closure', 'Immacolata', { start: `${startYear}-12-08` }),
    entry('christmas-party', 'event', 'Festa di Natale del dojo', {
      start: lastWeekdayOnOrBefore(`${startYear}-12-22`, 'sat'),
      time: '16:00',
    }),
    entry('christmas-break', 'closure', 'Vacanze di Natale', {
      start: `${startYear}-12-23`,
      end: `${nextYear}-01-06`,
    }),
    entry('guest-master-seminar', 'event', 'Stage con il maestro ospite', {
      start: nthWeekdayOfMonth(nextYear, '01', 'sat', 3),
      time: '10:00',
    }),
    entry('kata-regional', 'event', 'Gara regionale di kata', { start: nthWeekdayOfMonth(nextYear, '02', 'sun', 2) }),
    entry('gym-unavailable', 'closure', 'Lezioni sospese: palestra occupata', {
      start: nthWeekdayOfMonth(nextYear, '03', 'wed', 2),
    }),
    entry('easter-break', 'closure', 'Vacanze di Pasqua', {
      start: addDays(easter, -EASTER_BREAK_DAYS_BEFORE),
      end: addDays(easter, EASTER_BREAK_DAYS_AFTER),
    }),
    entry('liberation-day', 'closure', 'Festa della Liberazione', { start: `${nextYear}-04-25` }),
    entry('labour-day', 'closure', 'Festa dei lavoratori', { start: `${nextYear}-05-01` }),
    entry('republic-day', 'closure', 'Festa della Repubblica', { start: `${nextYear}-06-02` }),
    entry('belt-ceremony', 'event', 'Cerimonia delle cinture', {
      start: nthWeekdayOfMonth(nextYear, '06', 'sat', 2),
      time: '17:00',
    }),
    entry('last-lesson', 'event', "Ultima lezione dell'anno", { start: lastWeekdayOnOrBefore(`${nextYear}-06-30`, 'fri') }),
  ]
}

/** Builds a sample calendar for the season of today, adding the next season when fewer than six entries are ahead. */
export function buildSampleCalendar(today: IsoDate): CalendarEntry[] {
  const seasonYear = Number(seasonOf(today).start.slice(0, 4))
  const currentSeason = seasonSampleEntries(seasonYear)
  const needsNextSeason = upcomingEntries(currentSeason, today, UPCOMING_ENTRIES_TARGET).length < UPCOMING_ENTRIES_TARGET
  return sortEntries(needsNextSeason ? [...currentSeason, ...seasonSampleEntries(seasonYear + 1)] : currentSeason)
}
