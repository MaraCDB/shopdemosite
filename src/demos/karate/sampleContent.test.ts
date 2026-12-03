import { describe, expect, it } from 'vitest'
import { visibleAnnouncements } from './announcement'
import { dojoContentSchema, scheduleSchema } from './content'
import { addDays } from './dates'
import { KARATE_PHOTOS } from './photos'
import { buildSampleCalendar } from './sampleCalendar'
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
  it('builds two announcements around today', () => {
    const { announcements } = buildSampleContent('2026-11-29')
    expect(announcements).toHaveLength(2)
    expect(announcements[0]).toMatchObject({ publishedOn: '2026-11-27', expiresOn: '2026-12-04' })
    expect(announcements[1]).toMatchObject({ publishedOn: '2026-11-23', expiresOn: '2026-12-09' })
    expect(new Set(announcements.map((announcement) => announcement.id)).size).toBe(2)
  })

  it('includes the sample calendar', () => {
    expect(buildSampleContent('2026-11-29').calendar).toEqual(buildSampleCalendar('2026-11-29'))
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

  it('is valid, current and showing announcements on every day from 2026-01-01 to 2027-12-31', () => {
    const firstDay = '2026-01-01'
    const lastDay = '2027-12-31'
    for (let today = firstDay; today <= lastDay; today = addDays(today, 1)) {
      const sample = buildSampleContent(today)
      expect(sample.schedule.updatedOn <= today, today).toBe(true)
      expect(isScheduleCurrent(sample.schedule, today), today).toBe(true)
      expect(visibleAnnouncements(sample.announcements, today).length, today).toBeGreaterThanOrEqual(1)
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

  it('keeps the announcement texts free of days and months too', () => {
    const text = buildSampleContent('2026-11-29')
      .announcements.map((announcement) => announcement.text)
      .join(' ')
    expect(text).not.toMatch(/luned|marted|mercoled|gioved|venerd|sabato|domenica|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|\d/i)
  })
})
