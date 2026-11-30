import { describe, expect, it } from 'vitest'
import { addDays, formatDayMonthIt } from './dates'

describe('addDays', () => {
  it('crosses the year boundary', () => {
    expect(addDays('2026-12-30', 5)).toBe('2027-01-04')
  })

  it('goes back across a month boundary', () => {
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28')
  })

  it('returns the same date for zero days', () => {
    expect(addDays('2026-11-29', 0)).toBe('2026-11-29')
  })
})

describe('formatDayMonthIt', () => {
  it('formats the short month', () => {
    expect(formatDayMonthIt('2026-11-12', 'short')).toBe('12 nov')
  })

  it('formats the long month', () => {
    expect(formatDayMonthIt('2026-09-03', 'long')).toBe('3 settembre')
  })
})
