import { describe, expect, it } from 'vitest'
import {
  createEntryDraft,
  draftFromEntry,
  easterSunday,
  entryDraftProblems,
  entryFromDraft,
  formatBadgeDate,
  formatEntryWhen,
  groupEntriesByMonth,
  isEntryPast,
  sortEntries,
  upcomingEntries,
} from './calendar'
import type { CalendarEntryDraft } from './calendar'
import { calendarEntrySchema } from './content'
import type { CalendarEntry } from './content'

function makeEntry(overrides: Partial<CalendarEntry> = {}): CalendarEntry {
  return { id: 'entry-1', kind: 'event', title: 'Evento', start: '2026-12-10', end: null, time: null, ...overrides }
}

function makeDraft(overrides: Partial<CalendarEntryDraft> = {}): CalendarEntryDraft {
  return { id: 'entry-1', kind: 'event', title: 'Evento', start: '2026-12-10', end: '', time: '', ...overrides }
}

describe('easterSunday', () => {
  it.each([
    [2026, '2026-04-05'],
    [2027, '2027-03-28'],
    [2028, '2028-04-16'],
  ])('returns the Easter date of %i', (year, expected) => {
    expect(easterSunday(year)).toBe(expected)
  })
})

describe('isEntryPast and upcomingEntries', () => {
  const multiDay = makeEntry({ id: 'multi', start: '2026-11-30', end: '2026-12-03' })
  const singleDay = makeEntry({ id: 'single', start: '2026-11-30', end: null })

  it('keeps a multi-day entry current until its last day', () => {
    expect(isEntryPast(multiDay, '2026-12-01')).toBe(false)
    expect(upcomingEntries([multiDay], '2026-12-01', 6)).toEqual([multiDay])
    expect(isEntryPast(multiDay, '2026-12-03')).toBe(false)
    expect(isEntryPast(multiDay, '2026-12-04')).toBe(true)
  })

  it('treats a one-day entry as past the day after', () => {
    expect(isEntryPast(singleDay, '2026-11-30')).toBe(false)
    expect(isEntryPast(singleDay, '2026-12-01')).toBe(true)
    expect(upcomingEntries([singleDay], '2026-12-01', 6)).toEqual([])
  })

  it('returns only the first entries in order, up to the limit', () => {
    const entries = Array.from({ length: 8 }, (_, index) =>
      makeEntry({ id: `e${index}`, start: `2026-12-${String(20 - index).padStart(2, '0')}` }),
    )
    const result = upcomingEntries(entries, '2026-12-01', 6)
    expect(result.map((entry) => entry.id)).toEqual(['e7', 'e6', 'e5', 'e4', 'e3', 'e2'])
  })
})

describe('sortEntries', () => {
  it('orders by start, then untimed first, then time, then title, without mutating', () => {
    const at17 = makeEntry({ id: 'at17', time: '17:00' })
    const at09 = makeEntry({ id: 'at09', time: '09:00' })
    const untimed = makeEntry({ id: 'untimed' })
    const earlier = makeEntry({ id: 'earlier', start: '2026-12-01', time: '18:00' })
    const input = [at17, at09, untimed, earlier]
    expect(sortEntries(input).map((entry) => entry.id)).toEqual(['earlier', 'untimed', 'at09', 'at17'])
    expect(input.map((entry) => entry.id)).toEqual(['at17', 'at09', 'untimed', 'earlier'])
  })

  it('breaks ties by title in Italian order', () => {
    const second = makeEntry({ id: 'second', title: 'Zeta' })
    const first = makeEntry({ id: 'first', title: 'Alfa' })
    expect(sortEntries([second, first]).map((entry) => entry.id)).toEqual(['first', 'second'])
  })
})

describe('groupEntriesByMonth', () => {
  it('groups by the month of the start date, with an Italian label', () => {
    const holidays = makeEntry({ id: 'holidays', title: 'Vacanze di Natale', start: '2026-12-23', end: '2027-01-06' })
    const later = makeEntry({ id: 'later', start: '2027-01-16' })
    const groups = groupEntriesByMonth([later, holidays])
    expect(groups.map((group) => [group.key, group.label])).toEqual([
      ['2026-12', 'dicembre 2026'],
      ['2027-01', 'gennaio 2027'],
    ])
    expect(groups[0].entries).toEqual([holidays])
    expect(groups[1].entries).toEqual([later])
  })
})

describe('formatting', () => {
  it('formats the badge date with the short weekday', () => {
    expect(formatBadgeDate('2026-12-07')).toBe('lun 07/12')
    expect(formatBadgeDate('2026-12-13')).toBe('dom 13/12')
  })

  it('formats when an entry happens', () => {
    expect(formatEntryWhen(makeEntry({ start: '2026-12-07', end: '2026-12-08' }))).toBe('dal 07/12 al 08/12')
    expect(formatEntryWhen(makeEntry({ start: '2026-12-19', time: '16:00' }))).toBe('il 19/12 alle 16:00')
  })
})

describe('entryDraftProblems', () => {
  it('accepts a valid draft', () => {
    expect(entryDraftProblems(makeDraft({ end: '2026-12-11', time: '18:30' }))).toEqual([])
  })

  it('requires a title', () => {
    expect(entryDraftProblems(makeDraft({ title: '  ' }))).toContain('Scrivi il titolo.')
  })

  it('limits the title to 40 characters', () => {
    expect(entryDraftProblems(makeDraft({ title: 'a'.repeat(41) }))).toContain(
      'Il titolo può avere al massimo 40 caratteri.',
    )
    expect(entryDraftProblems(makeDraft({ title: 'a'.repeat(40) }))).toEqual([])
  })

  it('requires a valid start date', () => {
    expect(entryDraftProblems(makeDraft({ start: '2026-02-30' }))).toContain('Scegli una data di inizio valida.')
    expect(entryDraftProblems(makeDraft({ start: '' }))).toContain('Scegli una data di inizio valida.')
  })

  it('rejects an invalid end date and an end that is not after the start', () => {
    expect(entryDraftProblems(makeDraft({ end: 'domani' }))).toContain('La data di fine non è valida.')
    expect(entryDraftProblems(makeDraft({ end: '2026-12-10' }))).toContain(
      'La data di fine deve venire dopo quella di inizio.',
    )
    expect(entryDraftProblems(makeDraft({ end: '2026-12-09' }))).toContain(
      'La data di fine deve venire dopo quella di inizio.',
    )
  })

  it('rejects a malformed time', () => {
    expect(entryDraftProblems(makeDraft({ time: '25:00' }))).toContain("Scrivi l'orario come 18:30.")
  })
})

describe('draft conversion', () => {
  it('turns empty end and time into null and trims the title', () => {
    expect(entryFromDraft(makeDraft({ title: '  Gara  ' }))).toEqual(makeEntry({ title: 'Gara', end: null, time: null }))
  })

  it('round-trips an entry with every field', () => {
    const entry = makeEntry({ end: '2026-12-12', time: '09:30' })
    expect(entryFromDraft(draftFromEntry(entry))).toEqual(entry)
    expect(draftFromEntry(entry)).toMatchObject({ end: '2026-12-12', time: '09:30' })
  })

  it('produces entries the schema accepts', () => {
    const entry = entryFromDraft(makeDraft({ end: '2026-12-11', time: '18:30' }))
    expect(calendarEntrySchema.safeParse(entry).success).toBe(true)
  })
})

describe('calendarEntrySchema', () => {
  it('rejects an end that is not after the start', () => {
    expect(calendarEntrySchema.safeParse(makeEntry({ end: '2026-12-10' })).success).toBe(false)
  })

  it('rejects an empty title and a malformed time', () => {
    expect(calendarEntrySchema.safeParse(makeEntry({ title: '  ' })).success).toBe(false)
    expect(calendarEntrySchema.safeParse(makeEntry({ time: '25:00' })).success).toBe(false)
  })
})

describe('createEntryDraft', () => {
  it('builds an empty event one week after today with a fresh id', () => {
    const existing = [makeDraft({ id: 'entry-taken' })]
    const draft = createEntryDraft(existing, '2026-12-01', 1_700_000_000_000)
    expect(draft).toMatchObject({ kind: 'event', title: '', start: '2026-12-08', end: '', time: '' })
    expect(draft.id.startsWith('entry-')).toBe(true)
    expect(existing.map((item) => item.id)).not.toContain(draft.id)
  })
})
