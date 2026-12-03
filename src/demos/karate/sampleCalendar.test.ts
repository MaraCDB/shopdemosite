import { describe, expect, it } from 'vitest'
import { sortEntries, upcomingEntries } from './calendar'
import { calendarEntrySchema } from './content'
import type { CalendarEntry } from './content'
import { addDays } from './dates'
import { buildSampleCalendar, seasonSampleEntries } from './sampleCalendar'

function findEntry(entries: CalendarEntry[], title: string): CalendarEntry | undefined {
  return entries.find((entry) => entry.title === title)
}

describe('seasonSampleEntries', () => {
  const entries = seasonSampleEntries(2026)

  it('has 15 entries with unique ids that pass the schema', () => {
    expect(entries).toHaveLength(15)
    expect(new Set(entries.map((entry) => entry.id)).size).toBe(15)
    entries.forEach((entry) => expect(calendarEntrySchema.safeParse(entry).success).toBe(true))
  })

  it.each([
    ['Inizio dei corsi', '2026-09-07', null, null],
    ['Lezione aperta per i nuovi iscritti', '2026-09-12', null, '10:00'],
    ['Festa di Natale del dojo', '2026-12-19', null, '16:00'],
    ['Vacanze di Natale', '2026-12-23', '2027-01-06', null],
    ['Vacanze di Pasqua', '2027-03-25', '2027-03-30', null],
    ['Cerimonia delle cinture', '2027-06-12', null, '17:00'],
    ["Ultima lezione dell'anno", '2027-06-25', null, null],
  ])('places "%s" on the expected dates', (title, start, end, time) => {
    expect(findEntry(entries, title)).toMatchObject({ start, end, time })
  })

  it('never names months, weekdays or digits in titles', () => {
    const text = entries.map((entry) => entry.title).join(' ')
    expect(text).not.toMatch(
      /luned|marted|mercoled|gioved|venerd|sabato|domenica|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|\d/i,
    )
  })
})

describe('buildSampleCalendar', () => {
  it('returns sorted entries', () => {
    const calendar = buildSampleCalendar('2026-10-01')
    expect(calendar).toEqual(sortEntries(calendar))
  })

  it('always leaves six upcoming entries, every day from 2026 to 2027', () => {
    for (let day = '2026-01-01'; day <= '2027-12-31'; day = addDays(day, 1)) {
      expect(upcomingEntries(buildSampleCalendar(day), day, 6)).toHaveLength(6)
    }
  })
})
