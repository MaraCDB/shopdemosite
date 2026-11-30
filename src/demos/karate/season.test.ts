import { describe, expect, it } from 'vitest'
import { confirmSchedule, isScheduleCurrent, seasonOf } from './season'
import { SAMPLE_COURSES } from './sampleContent'

describe('seasonOf', () => {
  it('returns the season that started in September of the same year', () => {
    expect(seasonOf('2026-11-29')).toEqual({ start: '2026-09-01', end: '2027-08-31', label: '2026/27' })
  })

  it('keeps 31 August in the old season', () => {
    expect(seasonOf('2027-08-31').label).toBe('2026/27')
  })

  it('starts the new season on 1 September', () => {
    expect(seasonOf('2027-09-01').label).toBe('2027/28')
  })

  it('pads the closing year of the label', () => {
    expect(seasonOf('2099-10-01').label).toBe('2099/00')
  })

  it('treats January as part of the season that started the year before', () => {
    expect(seasonOf('2027-01-15')).toEqual({ start: '2026-09-01', end: '2027-08-31', label: '2026/27' })
  })
})

describe('isScheduleCurrent', () => {
  const schedule = { updatedOn: '2027-05-10', courses: SAMPLE_COURSES }

  it('is current on the last day of the season', () => {
    expect(isScheduleCurrent(schedule, '2027-08-31')).toBe(true)
  })

  it('is outdated from the first day of the next season', () => {
    expect(isScheduleCurrent(schedule, '2027-09-01')).toBe(false)
  })
})

describe('confirmSchedule', () => {
  it('marks the schedule as updated today and makes it current', () => {
    const confirmed = confirmSchedule(SAMPLE_COURSES, '2027-09-12')
    expect(confirmed).toEqual({ updatedOn: '2027-09-12', courses: SAMPLE_COURSES })
    expect(isScheduleCurrent(confirmed, '2027-09-12')).toBe(true)
  })
})
