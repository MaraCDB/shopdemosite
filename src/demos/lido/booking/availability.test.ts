import { describe, expect, it } from 'vitest'
import { bookingCode, freeSpots, hashString, totalFreeSpots } from './availability'
import { ZONES } from './pricing'
import { isWeekend, nextBookableDates } from './season'
import type { IsoDate } from './season'

const SEASON_2027_DAYS = nextBookableDates('2027-01-01', 200)
const datesInMonth = (month: string): IsoDate[] => SEASON_2027_DAYS.filter((date) => date.slice(5, 7) === month)
const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length

describe('availability', () => {
  it('hashes strings with FNV-1a', () => {
    expect(hashString('')).toBe(0x811c9dc5)
    expect(hashString('a')).toBe(0xe40c292c)
  })

  it('is stable between calls', () => {
    expect(freeSpots('2027-07-13', 'centrali')).toBe(freeSpots('2027-07-13', 'centrali'))
  })

  it('stays between zero and the zone capacity for the whole 2027 season', () => {
    expect(SEASON_2027_DAYS).toHaveLength(107)
    for (const zone of ZONES) {
      for (const date of SEASON_2027_DAYS) {
        const spots = freeSpots(date, zone.id)
        expect(spots).toBeGreaterThanOrEqual(0)
        expect(spots).toBeLessThanOrEqual(zone.capacity)
      }
    }
  })

  it('has fewer free spots in August than in June', () => {
    const augustAverage = average(datesInMonth('08').map((date) => freeSpots(date, 'centrali')))
    const juneAverage = average(datesInMonth('06').map((date) => freeSpots(date, 'centrali')))
    expect(augustAverage).toBeLessThan(juneAverage)
  })

  it('has fewer free spots on weekends than on weekdays', () => {
    const weekendSpots = SEASON_2027_DAYS.filter(isWeekend).map((date) => freeSpots(date, 'centrali'))
    const weekdaySpots = SEASON_2027_DAYS.filter((date) => !isWeekend(date)).map((date) => freeSpots(date, 'centrali'))
    expect(average(weekendSpots)).toBeLessThan(average(weekdaySpots))
  })

  it('sells out the front row on some August days', () => {
    expect(datesInMonth('08').some((date) => freeSpots(date, 'prima-fila') === 0)).toBe(true)
  })

  it('never sells out the last rows in June', () => {
    expect(datesInMonth('06').every((date) => freeSpots(date, 'ultime') > 0)).toBe(true)
  })

  it('sums the zones in the total', () => {
    for (const date of ['2027-06-01', '2027-07-13', '2027-08-15']) {
      const zoneSum = ZONES.reduce((total, zone) => total + freeSpots(date, zone.id), 0)
      expect(totalFreeSpots(date)).toBe(zoneSum)
    }
  })

  it('builds a stable booking code', () => {
    const parts = ['2027-07-13', 'centrali', 'umbrella-2', 'Anna']
    const code = bookingCode(parts)
    expect(code.startsWith('MD-')).toBe(true)
    expect(code).toHaveLength(9)
    expect(bookingCode(parts)).toBe(code)
    expect(bookingCode([...parts.slice(0, 3), 'Luca'])).not.toBe(code)
  })
})
