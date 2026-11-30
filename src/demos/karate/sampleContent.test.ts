import { describe, expect, it } from 'vitest'
import { isAnnouncementVisible } from './announcement'
import { dojoContentSchema, scheduleSchema } from './content'
import { addDays } from './dates'
import { KARATE_PHOTOS } from './photos'
import { buildSampleContent, buildSamplePosts, SAMPLE_COURSES, SAMPLE_POSTS } from './sampleContent'
import { isScheduleCurrent } from './season'
import { scheduleProblems } from './schedule'

describe('SAMPLE_COURSES', () => {
  it('is a valid schedule with no problems', () => {
    expect(scheduleProblems(SAMPLE_COURSES)).toEqual([])
    expect(scheduleSchema.safeParse({ updatedOn: '2026-11-29', courses: SAMPLE_COURSES }).success).toBe(true)
  })

  it('has the three courses', () => {
    expect(SAMPLE_COURSES.map((course) => course.id)).toEqual(['bambini', 'ragazzi', 'adulti'])
  })
})

describe('buildSampleContent', () => {
  it('puts the announcement two days back and five days ahead', () => {
    const sample = buildSampleContent('2026-11-29')
    expect(sample.announcement).toMatchObject({ publishedOn: '2026-11-27', expiresOn: '2026-12-04' })
  })

  it('updates the schedule on 3 September of the season start year', () => {
    expect(buildSampleContent('2026-11-29').schedule.updatedOn).toBe('2026-09-03')
    expect(buildSampleContent('2027-07-15').schedule.updatedOn).toBe('2026-09-03')
    expect(buildSampleContent('2027-08-31').schedule.updatedOn).toBe('2026-09-03')
  })

  it('never dates the schedule update in the future on 1 and 2 September', () => {
    expect(buildSampleContent('2027-09-01').schedule.updatedOn).toBe('2027-09-01')
    expect(buildSampleContent('2027-09-02').schedule.updatedOn).toBe('2027-09-02')
    expect(buildSampleContent('2027-09-03').schedule.updatedOn).toBe('2027-09-03')
  })

  it('is valid, current and showing the announcement on each of 366 days', () => {
    for (let offset = 0; offset < 366; offset += 1) {
      const today = addDays('2027-01-01', offset)
      const sample = buildSampleContent(today)
      expect(sample.schedule.updatedOn <= today, today).toBe(true)
      expect(isScheduleCurrent(sample.schedule, today), today).toBe(true)
      expect(isAnnouncementVisible(sample.announcement, today), today).toBe(true)
      expect(dojoContentSchema.safeParse(sample).success, today).toBe(true)
    }
  })
})

describe('sample posts', () => {
  it('has 4 posts with the planned photos and ages', () => {
    expect(SAMPLE_POSTS.map((post) => post.photo)).toEqual(['cinture', 'bambini-saluto', 'kata-adulto', 'maestri'])
    expect(SAMPLE_POSTS.map((post) => post.daysAgo)).toEqual([1, 4, 9, 15])
  })

  it('counts publication dates back from today', () => {
    expect(buildSamplePosts('2026-11-29').map((post) => post.publishedOn)).toEqual([
      '2026-11-28',
      '2026-11-25',
      '2026-11-20',
      '2026-11-14',
    ])
  })

  it('uses known photos, unique ids and no days or months in the texts', () => {
    const forbiddenWords =
      /\b(luned|marted|mercoled|gioved|venerd|sabato|domenica|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)/i
    expect(new Set(SAMPLE_POSTS.map((post) => post.id)).size).toBe(SAMPLE_POSTS.length)
    for (const post of SAMPLE_POSTS) {
      expect(KARATE_PHOTOS[post.photo]).toBeDefined()
      expect(post.alt.length).toBeGreaterThan(0)
      expect(post.text).not.toMatch(forbiddenWords)
      expect(post.text).not.toMatch(/\d/)
    }
  })

  it('keeps the announcement text free of days and months too', () => {
    const text = buildSampleContent('2026-11-29').announcement?.text ?? ''
    expect(text).not.toMatch(/luned|marted|mercoled|gioved|venerd|sabato|domenica|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|\d/i)
  })
})
