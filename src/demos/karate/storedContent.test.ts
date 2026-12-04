import { describe, expect, it } from 'vitest'
import type { DojoContent } from './content'
import { buildSampleContent } from './sampleContent'
import { parseStoredContent, serializeContent, STORAGE_KEY, STORAGE_VERSION } from './storedContent'

const sample = buildSampleContent('2026-11-29')

function envelope(mutate: (content: DojoContent) => void, version = STORAGE_VERSION): string {
  const content = structuredClone(sample)
  mutate(content)
  return JSON.stringify({ version, content })
}

describe('storage constants', () => {
  it('uses the agreed key and version', () => {
    expect(STORAGE_KEY).toBe('dojo-kizuna-demo')
    expect(STORAGE_VERSION).toBe(2)
  })
})

describe('serializeContent and parseStoredContent', () => {
  it('round-trips the content', () => {
    expect(parseStoredContent(serializeContent(sample))).toEqual(sample)
  })

  it('writes the version next to the content', () => {
    expect(JSON.parse(serializeContent(sample))).toEqual({ version: 2, content: sample })
  })

  it('keeps empty announcements and calendar', () => {
    const empty = { ...sample, announcements: [], calendar: [] }
    expect(parseStoredContent(serializeContent(empty))).toEqual(empty)
  })
})

describe('parseStoredContent rejects bad data', () => {
  it('returns null for missing or malformed input', () => {
    expect(parseStoredContent(null)).toBeNull()
    expect(parseStoredContent('')).toBeNull()
    expect(parseStoredContent('not json')).toBeNull()
    expect(parseStoredContent('null')).toBeNull()
    expect(parseStoredContent('[]')).toBeNull()
  })

  it('returns null for other versions', () => {
    expect(parseStoredContent(JSON.stringify({ version: 0, content: sample }))).toBeNull()
    expect(parseStoredContent(JSON.stringify({ version: 1, content: sample }))).toBeNull()
    expect(parseStoredContent(JSON.stringify({ version: 3, content: sample }))).toBeNull()
    expect(parseStoredContent(JSON.stringify({ content: sample }))).toBeNull()
  })

  it('returns null when the content is missing', () => {
    expect(parseStoredContent(JSON.stringify({ version: 2 }))).toBeNull()
  })

  it('returns null for a version 1 object with the old announcement field', () => {
    const { announcements, calendar, ...rest } = sample
    const legacy = { ...rest, announcement: announcements[0] }
    expect(calendar.length).toBeGreaterThan(0)
    expect(parseStoredContent(JSON.stringify({ version: 1, content: legacy }))).toBeNull()
    expect(parseStoredContent(JSON.stringify({ version: 2, content: legacy }))).toBeNull()
  })

  it('returns null for an announcement of 500 characters', () => {
    expect(parseStoredContent(envelope((content) => { content.announcements[0].text = 'x'.repeat(500) }))).toBeNull()
  })

  it('returns null for six announcements', () => {
    const sixAnnouncements = (content: DojoContent) => {
      content.announcements = Array.from({ length: 6 }, (_, index) => ({ ...sample.announcements[0], id: `n${index}` }))
    }
    expect(parseStoredContent(envelope(sixAnnouncements))).toBeNull()
  })

  it('accepts five announcements', () => {
    const fiveAnnouncements = (content: DojoContent) => {
      content.announcements = Array.from({ length: 5 }, (_, index) => ({ ...sample.announcements[0], id: `n${index}` }))
    }
    expect(parseStoredContent(envelope(fiveAnnouncements))?.announcements).toHaveLength(5)
  })

  it('returns null for more than 40 calendar entries', () => {
    const manyEntries = (content: DojoContent) => {
      content.calendar = Array.from({ length: 41 }, (_, index) => ({ ...sample.calendar[0], id: `e${index}` }))
    }
    expect(parseStoredContent(envelope(manyEntries))).toBeNull()
  })

  it('returns null for an invalid calendar entry', () => {
    expect(parseStoredContent(envelope((content) => { content.calendar[0].time = '25:00' }))).toBeNull()
  })

  it('returns null for a date that does not exist', () => {
    expect(parseStoredContent(envelope((content) => { content.announcements[0].expiresOn = '2027-02-30' }))).toBeNull()
    expect(parseStoredContent(envelope((content) => { content.schedule.updatedOn = '2027-02-30' }))).toBeNull()
  })

  it('returns null for an invalid time', () => {
    expect(parseStoredContent(envelope((content) => { content.schedule.courses[0].lessons[0].start = '25:00' }))).toBeNull()
  })

  it('returns null when a lesson ends before or when it starts', () => {
    expect(parseStoredContent(envelope((content) => { content.schedule.courses[0].lessons[0].end = '17:00' }))).toBeNull()
    expect(parseStoredContent(envelope((content) => { content.schedule.courses[0].lessons[0].end = '16:00' }))).toBeNull()
  })

  it('returns null without courses', () => {
    expect(parseStoredContent(envelope((content) => { content.schedule.courses = [] }))).toBeNull()
  })

  it('returns null for an unknown weekday', () => {
    expect(
      parseStoredContent(envelope((content) => { (content.schedule.courses[0].lessons[0] as { day: string }).day = 'xyz' })),
    ).toBeNull()
  })
})

describe('parseStoredContent discards extra fields', () => {
  it('drops unknown keys instead of rejecting the content', () => {
    const withExtra = JSON.parse(serializeContent(sample))
    withExtra.content.extra = '<script>'
    withExtra.content.schedule.courses[0].hacked = true
    withExtra.other = 1
    expect(parseStoredContent(JSON.stringify(withExtra))).toEqual(sample)
  })
})

describe('parseStoredContent list item ids', () => {
  it.each(['__proto__', 'x'.repeat(65), 'Upper', 'a_b', ''])(
    'rejects the announcement, calendar and course id %j',
    (badId) => {
      expect(parseStoredContent(envelope((content) => { content.announcements[0].id = badId }))).toBeNull()
      expect(parseStoredContent(envelope((content) => { content.calendar[0].id = badId }))).toBeNull()
      expect(parseStoredContent(envelope((content) => { content.schedule.courses[0].id = badId }))).toBeNull()
    },
  )

  it('accepts ids of 64 characters made of lowercase letters, digits and dashes', () => {
    const validId = `a-1${'b'.repeat(61)}`
    const content = parseStoredContent(
      envelope((draft) => {
        draft.announcements[0].id = validId
        draft.calendar[0].id = validId
        draft.schedule.courses[0].id = validId
      }),
    )
    expect(content?.announcements[0].id).toBe(validId)
    expect(content?.calendar[0].id).toBe(validId)
    expect(content?.schedule.courses[0].id).toBe(validId)
  })

  it('accepts every sample id', () => {
    expect(parseStoredContent(serializeContent(sample))).toEqual(sample)
  })
})
