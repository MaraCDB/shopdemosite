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
    expect(STORAGE_VERSION).toBe(1)
  })
})

describe('serializeContent and parseStoredContent', () => {
  it('round-trips the content', () => {
    expect(parseStoredContent(serializeContent(sample))).toEqual(sample)
  })

  it('writes the version next to the content', () => {
    expect(JSON.parse(serializeContent(sample))).toEqual({ version: 1, content: sample })
  })

  it('keeps a missing announcement as null', () => {
    expect(parseStoredContent(serializeContent({ ...sample, announcement: null }))?.announcement).toBeNull()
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
    expect(parseStoredContent(JSON.stringify({ version: 2, content: sample }))).toBeNull()
    expect(parseStoredContent(JSON.stringify({ content: sample }))).toBeNull()
  })

  it('returns null when the content is missing', () => {
    expect(parseStoredContent(JSON.stringify({ version: 1 }))).toBeNull()
  })

  it('returns null for an announcement of 500 characters', () => {
    expect(parseStoredContent(envelope((content) => { content.announcement!.text = 'x'.repeat(500) }))).toBeNull()
  })

  it('returns null for a date that does not exist', () => {
    expect(parseStoredContent(envelope((content) => { content.announcement!.expiresOn = '2027-02-30' }))).toBeNull()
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
