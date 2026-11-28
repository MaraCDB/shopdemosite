import { describe, expect, it } from 'vitest'
import {
  bookableRange,
  firstBookableDate,
  formatDateIt,
  formatShortDateIt,
  isBookable,
  isInSeason,
  isValidIsoDate,
  isWeekend,
  nextBookableDates,
  periodOf,
  seasonEnd,
  seasonStart,
} from './season'

describe('season', () => {
  it('knows the season boundaries', () => {
    expect(isInSeason('2027-05-31')).toBe(false)
    expect(isInSeason('2027-06-01')).toBe(true)
    expect(isInSeason('2027-09-15')).toBe(true)
    expect(isInSeason('2027-09-16')).toBe(false)
    expect(seasonStart(2027)).toBe('2027-06-01')
    expect(seasonEnd(2027)).toBe('2027-09-15')
  })

  it('finds the first bookable date', () => {
    expect(firstBookableDate('2026-11-27')).toBe('2027-06-01')
    expect(firstBookableDate('2027-03-10')).toBe('2027-06-01')
    expect(firstBookableDate('2027-07-13')).toBe('2027-07-13')
    expect(firstBookableDate('2027-09-16')).toBe('2028-06-01')
  })

  it('rejects past dates and accepts future seasons', () => {
    expect(isBookable('2027-07-12', '2027-07-13')).toBe(false)
    expect(isBookable('2027-07-13', '2027-07-13')).toBe(true)
    expect(isBookable('2028-07-13', '2027-07-13')).toBe(true)
    expect(isBookable('2027-10-01', '2027-07-13')).toBe(false)
  })

  it('builds the bookable range', () => {
    expect(bookableRange('2026-11-27')).toEqual({ min: '2027-06-01', max: '2027-09-15' })
    expect(bookableRange('2027-09-16')).toEqual({ min: '2028-06-01', max: '2028-09-15' })
  })

  it('lists the next bookable dates without passing the end of the season', () => {
    expect(nextBookableDates('2027-09-13', 4)).toEqual(['2027-09-13', '2027-09-14', '2027-09-15'])
    expect(nextBookableDates('2026-11-27', 2)).toEqual(['2027-06-01', '2027-06-02'])
    expect(nextBookableDates('2027-06-29', 3)).toEqual(['2027-06-29', '2027-06-30', '2027-07-01'])
    expect(nextBookableDates('2026-11-27', 0)).toEqual([])
  })

  it('assigns the price period', () => {
    expect(periodOf('2027-06-30')).toBe('low')
    expect(periodOf('2027-07-01')).toBe('mid')
    expect(periodOf('2027-08-31')).toBe('high')
    expect(periodOf('2027-09-01')).toBe('low')
  })

  it('validates calendar dates', () => {
    expect(isValidIsoDate('2027-02-30')).toBe(false)
    expect(isValidIsoDate('2028-02-29')).toBe(true)
    expect(isValidIsoDate('2027-02-29')).toBe(false)
    expect(isValidIsoDate('13/07/2027')).toBe(false)
    expect(isValidIsoDate('2027-7-13')).toBe(false)
  })

  it('detects weekends', () => {
    expect(isWeekend('2027-07-10')).toBe(true)
    expect(isWeekend('2027-07-11')).toBe(true)
    expect(isWeekend('2027-07-12')).toBe(false)
  })

  it('formats dates in Italian', () => {
    expect(formatDateIt('2027-07-13')).toBe('martedì 13 luglio 2027')
  })

  it('formats short dates in Italian', () => {
    expect(formatShortDateIt('2027-07-10')).toBe('sab 10/7')
    expect(formatShortDateIt('2027-06-01')).toBe('mar 1/6')
  })
})
